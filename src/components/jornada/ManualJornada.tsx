import { CartaoCapitulo } from '@/components/conteudo/CartaoCapitulo'
import { Selo } from '@/components/ui/Selo'
import type { CapituloResumo } from '@/lib/conteudo/tipos'
import { ROTAS_JORNADA } from '@/lib/jornada/rotas'
import { EIXOS } from '@/lib/raio-x/topicos'

type ManualJornadaProps = {
  capitulos: CapituloResumo[]
}

export function ManualJornada({ capitulos }: ManualJornadaProps) {
  const grupos = EIXOS.map((eixo) => ({
    eixo,
    capitulos: capitulos.filter((capitulo) => capitulo.eixo === eixo),
  })).filter((grupo) => grupo.capitulos.length > 0)

  return (
    <div className="flex flex-col gap-10">
      <CartaoResumo total={capitulos.length} />

      {grupos.map((grupo) => (
        <section
          key={grupo.eixo}
          aria-labelledby={`eixo-${grupo.eixo}`}
          className="flex flex-col gap-4"
        >
          <div className="flex flex-wrap items-center gap-2 border-b border-borda pb-2">
            <h2 id={`eixo-${grupo.eixo}`} className="font-titulo text-2xl font-semibold text-texto">
              {grupo.eixo}
            </h2>
            <Selo>
              {grupo.capitulos.length} {grupo.capitulos.length === 1 ? 'capítulo' : 'capítulos'}
            </Selo>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {grupo.capitulos.map((capitulo) => (
              <CartaoCapitulo
                key={capitulo.slug}
                capitulo={capitulo}
                href={ROTAS_JORNADA.capitulo(capitulo.slug)}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}

function CartaoResumo({ total }: { total: number }) {
  return (
    <p className="rounded-cartao border border-borda bg-superficie px-4 py-3 text-sm leading-relaxed text-texto-suave">
      {total} capítulos fictícios de demonstração, organizados pelos mesmos eixos do catálogo real.
      O Raio-X escolhe por onde começar e abre os trechos marcados para o seu perfil.
    </p>
  )
}
