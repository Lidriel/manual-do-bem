import { revalidatePath, revalidateTag } from 'next/cache'
import { NextResponse } from 'next/server'

import { esquemaEventoRevalidacao, planejarRevalidacao } from '@/lib/revalidacao/eventos'
import { segredoConfere } from '@/lib/revalidacao/segredo'

/**
 * Endpoint interno de revalidação sob demanda.
 *
 * Fica fora de /api para não colidir com o catch-all REST do Payload e não é
 * bloqueado por headers/middleware do next.config.ts. Aceita apenas o nome de
 * um evento conhecido; tags e paths vêm sempre do mapa fixo em
 * src/lib/revalidacao/eventos.ts.
 */
export async function POST(request: Request) {
  const segredoEsperado = process.env.REVALIDATE_SECRET
  if (!segredoEsperado) {
    console.error('[revalidar] REVALIDATE_SECRET não configurado; requisição recusada.')
    return NextResponse.json({ erro: 'serviço indisponível' }, { status: 503 })
  }

  const segredoRecebido = request.headers.get('x-revalidate-secret')
  if (!segredoConfere(segredoRecebido, segredoEsperado)) {
    return NextResponse.json({ erro: 'não autorizado' }, { status: 401 })
  }

  let corpo: unknown
  try {
    corpo = await request.json()
  } catch {
    return NextResponse.json({ erro: 'JSON inválido' }, { status: 400 })
  }

  const analise = esquemaEventoRevalidacao.safeParse(corpo)
  if (!analise.success) {
    return NextResponse.json({ erro: 'evento inválido' }, { status: 400 })
  }

  const { evento } = analise.data
  const plano = planejarRevalidacao(evento)

  // Next.js 16.5.3 exige o segundo argumento (perfil) em revalidateTag.
  // `{ expire: 0 }` força a expiração imediata do cache marcado com a tag.
  for (const tag of plano.tags) {
    revalidateTag(tag, { expire: 0 })
  }
  for (const caminho of plano.paths) {
    revalidatePath(caminho.path, caminho.type)
  }

  console.info(`[revalidar] Evento "${evento}" revalidado.`)
  return NextResponse.json({ revalidado: true, evento })
}
