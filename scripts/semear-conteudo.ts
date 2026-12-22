#!/usr/bin/env tsx
/**
 * Semeadura idempotente de conteúdo no CMS.
 *
 * Converte o conteúdo de src/conteudo-demo/ (18 artigos, Ajuda, Sobre e Dúvidas)
 * em documentos reais do Payload, com autoria de Lidriel e artigos publicados.
 *
 * - Carrega .env.local e .env sem sobrescrever variáveis já definidas.
 * - Não revalida o site (context.skipRevalidate = true).
 * - Por padrão cria apenas o que ainda não existe (identificado pelo slug do
 *   artigo ou pelo preenchimento do global), preservando edições feitas no painel.
 * - Use `--forcar` (ou SEED_FORCAR=1) para sobrescrever o conteúdo existente.
 * - Com `--somente-se-vazio` (ou SEED_SO_SE_VAZIO=1), os artigos só são criados
 *   quando a coleção está vazia; usado no `vercel-build` para popular um
 *   ambiente novo sem recriar artigos apagados ou editados no painel.
 */
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import dotenv from 'dotenv'
import { getPayload } from 'payload'

import type { Artigo, Ajuda, Duvida, Sobre } from '../src/payload-types'
import { SOBRE_PROJETO_DEMO, DUVIDAS_FREQUENTES_DEMO } from '../src/conteudo-demo/apoio'
import { CAPITULOS_DEMO } from '../src/conteudo-demo/capitulos'
import { CANAIS_EMERGENCIA_DEMO, CONTEUDO_EMERGENCIA_DEMO } from '../src/conteudo-demo/emergencia'
import type { BlocoConteudo, CapituloPublico } from '../src/lib/conteudo/tipos'

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
dotenv.config({ path: path.join(raiz, '.env.local'), quiet: true })
dotenv.config({ path: path.join(raiz, '.env'), quiet: true })

const forcar = process.argv.includes('--forcar') || process.env.SEED_FORCAR === '1'
const somenteSeVazio =
  process.argv.includes('--somente-se-vazio') || process.env.SEED_SO_SE_VAZIO === '1'

/**
 * Os dados em src/conteudo-demo/ carregam avisos de demonstração para o
 * laboratório. Ao entrarem no CMS como conteúdo do administrador Lidriel,
 * esses selos e notas saem; o texto educativo em si é preservado.
 */
function limparTextoDemo(texto: string): string {
  let limpo = texto
  for (const inicio of [
    'Conteúdo fictício de demonstração. ',
    'Texto fictício de demonstração. ',
  ]) {
    if (limpo.startsWith(inicio)) limpo = limpo.slice(inicio.length)
  }
  return limpo
    .replaceAll(' (Resposta de demonstração.)', '')
    .replaceAll('Esta é uma tela de demonstração com dados fictícios. ', '')
    .replaceAll(
      'Na versão real, este bloco reúne canais oficiais de emergência atualizados no CMS. Aqui os contatos são fictícios.',
      'Este bloco reúne os canais de ajuda. Em uma emergência real, procure também os serviços oficiais da sua cidade.',
    )
    .replaceAll(
      'Na versão real, este bloco lista os canais oficiais de denúncia. Aqui é apenas um exemplo fictício.',
      'Este bloco reúne os canais oficiais de denúncia. Em uma situação real, procure também os serviços oficiais da sua cidade.',
    )
    .replaceAll(
      'Este é um bloco de demonstração para validar leitura, contraste e espaçamento no celular.',
      'Guarde os canais oficiais de ajuda da sua cidade em um lugar fácil de acessar.',
    )
    .replaceAll(
      'Esta página é uma demonstração com canais fictícios: na versão real, os contatos oficiais virão do CMS.',
      'Os contatos oficiais de emergência devem ser conferidos na sua cidade.',
    )
    .replaceAll(
      'Demonstração — canais fictícios. Em uma emergência real, procure os serviços oficiais da sua cidade.',
      'Em uma emergência real, procure os serviços oficiais da sua cidade.',
    )
    .trim()
}

function limparTituloDemo(titulo: string): string {
  return limparTextoDemo(titulo).replace(/\s*\(exemplo\)\s*$/i, '')
}

function converterBloco(bloco: BlocoConteudo): Record<string, unknown> {
  const dados: Record<string, unknown> = { blockType: bloco.tipo }

  if (bloco.tipo === 'paragrafo') {
    dados.texto = limparTextoDemo(bloco.texto)
  } else if (bloco.tipo === 'facaAgora') {
    if (bloco.titulo) dados.titulo = limparTituloDemo(bloco.titulo)
    dados.itens = bloco.itens.map((texto) => ({ texto: limparTextoDemo(texto) }))
  } else if (bloco.tipo === 'atencao' || bloco.tipo === 'saibaMais') {
    if (bloco.titulo) dados.titulo = limparTituloDemo(bloco.titulo)
    dados.texto = limparTextoDemo(bloco.texto)
    if (bloco.tipo === 'saibaMais' && bloco.link) dados.link = bloco.link
  }

  if (bloco.para && bloco.para.length > 0) dados.para = bloco.para
  return dados
}

type DadosNovoArtigo = Omit<Artigo, 'id' | 'createdAt' | 'updatedAt'>

function dadosDoArtigo(capitulo: CapituloPublico): DadosNovoArtigo {
  return {
    titulo: limparTituloDemo(capitulo.titulo),
    slug: capitulo.slug,
    publicado: true,
    autor: capitulo.autor || 'Lidriel',
    resumo: limparTextoDemo(capitulo.resumo),
    eixo: capitulo.eixo as Artigo['eixo'],
    tempoLeituraMinutos: capitulo.tempoLeituraMinutos,
    revisadoEm: capitulo.revisadoEm,
    topicos: capitulo.topicos as Artigo['topicos'],
    fontes: capitulo.fontes.map((fonte) => ({
      orgao:
        fonte.orgao === 'Fonte de demonstração'
          ? 'Referência em revisão'
          : limparTextoDemo(fonte.orgao),
      titulo:
        fonte.titulo === 'Documento fictício de demonstração'
          ? 'Fonte oficial a revisar'
          : limparTextoDemo(fonte.titulo),
      url: fonte.url,
    })),
    blocos: capitulo.blocos.map(converterBloco) as unknown as Artigo['blocos'],
  }
}

const dadosAjuda: Omit<Ajuda, 'id' | 'updatedAt' | 'createdAt'> = {
  titulo: limparTituloDemo(CONTEUDO_EMERGENCIA_DEMO.titulo),
  texto: limparTextoDemo(CONTEUDO_EMERGENCIA_DEMO.texto),
  nota: limparTextoDemo(CONTEUDO_EMERGENCIA_DEMO.nota),
  primeirosPassos: CONTEUDO_EMERGENCIA_DEMO.primeirosPassos.map((texto) => ({
    texto: limparTextoDemo(texto),
  })),
  lembretes: CONTEUDO_EMERGENCIA_DEMO.lembretes.map((texto) => ({
    texto: limparTextoDemo(texto),
  })),
  canais: CANAIS_EMERGENCIA_DEMO.map((canal) => ({
    nome: canal.nome.replace('Canal de demonstração', 'Canal de exemplo'),
    contato: canal.contato.replace('(fictício)', '(exemplo)'),
    ...(canal.descricao
      ? {
          descricao: limparTextoDemo(
            canal.descricao
              .replace(
                'Exemplo de canal para testar o alerta de emergência.',
                'Canal de exemplo até os contatos oficiais serem cadastrados no painel.',
              )
              .replace(
                'Os contatos reais serão cadastrados no CMS na Fase 5.',
                'Os contatos oficiais serão cadastrados no painel.',
              ),
          ),
        }
      : {}),
    ...(canal.href ? { href: canal.href } : {}),
  })),
}

const dadosSobre: Omit<Sobre, 'id' | 'updatedAt' | 'createdAt'> = {
  paragrafos: SOBRE_PROJETO_DEMO.paragrafos.map((texto) => ({ texto: limparTextoDemo(texto) })),
  principios: SOBRE_PROJETO_DEMO.principios.map((principio) => ({
    titulo: limparTituloDemo(principio.titulo),
    texto: limparTextoDemo(principio.texto),
  })),
  aviso: limparTextoDemo(SOBRE_PROJETO_DEMO.aviso),
}

const dadosDuvidas: Omit<Duvida, 'id' | 'updatedAt' | 'createdAt'> = {
  itens: DUVIDAS_FREQUENTES_DEMO.map((item) => ({
    pergunta: limparTextoDemo(item.pergunta),
    resposta: limparTextoDemo(item.resposta),
  })),
}

const contadores = {
  artigosCriados: 0,
  artigosAtualizados: 0,
  artigosMantidos: 0,
  globaisCriados: 0,
  globaisAtualizados: 0,
  globaisMantidos: 0,
}

async function semearArtigos(payload: Awaited<ReturnType<typeof getPayload>>) {
  if (somenteSeVazio) {
    const { totalDocs } = await payload.count({ collection: 'artigos', overrideAccess: true })
    if (totalDocs > 0) {
      contadores.artigosMantidos += CAPITULOS_DEMO.length
      return
    }
  }

  for (const capitulo of CAPITULOS_DEMO) {
    const existente = await payload.find({
      collection: 'artigos',
      where: { slug: { equals: capitulo.slug } },
      limit: 1,
      depth: 0,
      overrideAccess: true,
    })

    const dados = dadosDoArtigo(capitulo)
    const docExistente = existente.docs[0]

    if (docExistente && !forcar) {
      contadores.artigosMantidos += 1
      continue
    }

    if (docExistente) {
      await payload.update({
        collection: 'artigos',
        id: docExistente.id,
        data: dados,
        overrideAccess: true,
        context: { skipRevalidate: true },
      })
      contadores.artigosAtualizados += 1
    } else {
      await payload.create({
        collection: 'artigos',
        data: dados,
        overrideAccess: true,
        context: { skipRevalidate: true },
      })
      contadores.artigosCriados += 1
    }
  }
}

async function semearGlobais(payload: Awaited<ReturnType<typeof getPayload>>) {
  const ajuda = await payload.findGlobal({ slug: 'ajuda', depth: 0, overrideAccess: true })
  const ajudaPreenchida = Boolean(
    (ajuda as { texto?: unknown }).texto &&
    (ajuda as { nota?: unknown }).nota &&
    Array.isArray((ajuda as { canais?: unknown[] }).canais) &&
    ((ajuda as { canais?: unknown[] }).canais?.length ?? 0) > 0,
  )
  if (forcar || !ajudaPreenchida) {
    await payload.updateGlobal({
      slug: 'ajuda',
      data: dadosAjuda,
      overrideAccess: true,
      context: { skipRevalidate: true },
    })
    if (forcar && ajudaPreenchida) contadores.globaisAtualizados += 1
    else contadores.globaisCriados += 1
  } else {
    contadores.globaisMantidos += 1
  }

  const sobre = await payload.findGlobal({ slug: 'sobre', depth: 0, overrideAccess: true })
  const sobrePreenchido = Boolean(
    (sobre as { aviso?: unknown }).aviso &&
    Array.isArray((sobre as { paragrafos?: unknown[] }).paragrafos) &&
    ((sobre as { paragrafos?: unknown[] }).paragrafos?.length ?? 0) > 0,
  )
  if (forcar || !sobrePreenchido) {
    await payload.updateGlobal({
      slug: 'sobre',
      data: dadosSobre,
      overrideAccess: true,
      context: { skipRevalidate: true },
    })
    if (forcar && sobrePreenchido) contadores.globaisAtualizados += 1
    else contadores.globaisCriados += 1
  } else {
    contadores.globaisMantidos += 1
  }

  const duvidas = await payload.findGlobal({ slug: 'duvidas', depth: 0, overrideAccess: true })
  const itensDuvidas = (duvidas as { itens?: unknown[] }).itens
  if (forcar || !Array.isArray(itensDuvidas) || itensDuvidas.length === 0) {
    await payload.updateGlobal({
      slug: 'duvidas',
      data: dadosDuvidas,
      overrideAccess: true,
      context: { skipRevalidate: true },
    })
    if (forcar && Array.isArray(itensDuvidas) && itensDuvidas.length > 0) {
      contadores.globaisAtualizados += 1
    } else {
      contadores.globaisCriados += 1
    }
  } else {
    contadores.globaisMantidos += 1
  }
}

async function principal() {
  // Import dinâmico depois de dotenv: payload.config exige os segredos carregados.
  const { default: config } = await import('../src/payload.config')
  const payload = await getPayload({ config })

  try {
    await semearArtigos(payload)
    await semearGlobais(payload)

    console.log(
      [
        '[seed] Conteúdo semeado.',
        `Artigos: ${contadores.artigosCriados} criados, ${contadores.artigosAtualizados} atualizados, ${contadores.artigosMantidos} mantidos.`,
        `Globais: ${contadores.globaisCriados} criados, ${contadores.globaisAtualizados} atualizados, ${contadores.globaisMantidos} mantidos.`,
        forcar
          ? 'Modo --forcar: conteúdo existente foi sobrescrito.'
          : somenteSeVazio
            ? 'Modo --somente-se-vazio: artigos existentes foram preservados.'
            : 'Dica: use --forcar para sobrescrever conteúdo existente.',
      ].join('\n'),
    )
  } finally {
    await payload.destroy()
  }
}

principal().catch((erro) => {
  console.error('[seed] Falha ao semear conteúdo:', erro)
  process.exit(1)
})
