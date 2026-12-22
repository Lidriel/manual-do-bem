import config from '@payload-config'
import { cacheLife, cacheTag } from 'next/cache'
import { getPayload } from 'payload'

import type {
  AjudaPublica,
  CapituloPublico,
  CapituloResumo,
  DuvidaFrequente,
  SobrePublico,
} from './tipos'

import {
  normalizarAjuda,
  normalizarArtigoPublico,
  normalizarDuvidas,
  normalizarResumosDeArtigos,
  normalizarSobre,
} from './artigos'
import { normalizarUrlImagem } from './urls'

export const TTL_CONTEUDO_SEGUNDOS = 300

export type ConfiguracaoSitePublica = {
  nome: string
  descricaoCurta: string
  contato: string | null
  configurado: boolean
}

export type VarianteImagemPublica = {
  url: string
  width: number | null
  height: number | null
}

export type MidiaPublica = {
  id: number | string
  alt: string
  legenda: string | null
  url: string
  width: number | null
  height: number | null
  variantes: {
    miniatura: VarianteImagemPublica | null
    cartao: VarianteImagemPublica | null
    capa: VarianteImagemPublica | null
  }
}

const CONFIGURACAO_PADRAO: ConfiguracaoSitePublica = {
  nome: 'Manual do BEM',
  descricaoCurta:
    'Educação socioeconômica e financeira para brasileiros: clareza e direcionamento prático, do que é urgente ao que você quer construir.',
  contato: null,
  configurado: false,
}

type DocumentoConfiguracao = {
  nome?: string | null
  descricaoCurta?: string | null
  contato?: string | null
  updatedAt?: string | null
  id?: number | string | null
}

type VariantePayload =
  | {
      url?: string | null
      width?: number | null
      height?: number | null
    }
  | null
  | undefined

type DocumentoMidia = {
  id: number | string
  alt?: string | null
  legenda?: string | null
  url?: string | null
  width?: number | null
  height?: number | null
  sizes?: {
    miniatura?: VariantePayload
    cartao?: VariantePayload
    capa?: VariantePayload
  } | null
  updatedAt?: string | null
}

function textoOuNull(valor: unknown): string | null {
  return typeof valor === 'string' && valor.trim().length > 0 ? valor.trim() : null
}

function normalizarVariante(variante: VariantePayload): VarianteImagemPublica | null {
  const url = textoOuNull(variante?.url)
  if (!url) return null
  return {
    url: normalizarUrlImagem(url),
    width: typeof variante?.width === 'number' ? variante.width : null,
    height: typeof variante?.height === 'number' ? variante.height : null,
  }
}

function logErroConteudo(contexto: string, erro: unknown) {
  const causa =
    erro && typeof erro === 'object' && 'cause' in erro
      ? (erro as { cause?: unknown }).cause
      : undefined
  const mensagem = erro instanceof Error ? erro.message : String(erro)
  console.error(`[conteudo] ${contexto} ${mensagem}`, { causa })
}

function normalizarMidia(doc: DocumentoMidia): MidiaPublica | null {
  const url = textoOuNull(doc.url)
  const alt = textoOuNull(doc.alt)
  if (!url || !alt) return null

  return {
    id: doc.id,
    alt,
    legenda: textoOuNull(doc.legenda),
    url: normalizarUrlImagem(url),
    width: typeof doc.width === 'number' ? doc.width : null,
    height: typeof doc.height === 'number' ? doc.height : null,
    variantes: {
      miniatura: normalizarVariante(doc.sizes?.miniatura),
      cartao: normalizarVariante(doc.sizes?.cartao),
      capa: normalizarVariante(doc.sizes?.capa),
    },
  }
}

/**
 * Configurações públicas do site, cacheadas com tag `site` e TTL de 5 minutos.
 * Em caso de banco indisponível (ex.: build em CI sem banco) devolve o padrão seguro.
 */
export async function getConfiguracoesSite(): Promise<ConfiguracaoSitePublica> {
  'use cache'
  cacheTag('site')
  // TTL: stale 300s, revalidate 300s, expire 600s (5 minutos de validade).
  cacheLife({ stale: 300, revalidate: 300, expire: 600 })

  try {
    const payload = await getPayload({ config })
    const doc = (await payload.findGlobal({
      slug: 'configuracoes-site',
      depth: 0,
      overrideAccess: false,
      draft: false,
    })) as DocumentoConfiguracao | null

    const nome = textoOuNull(doc?.nome)
    const descricaoCurta = textoOuNull(doc?.descricaoCurta)
    const configurado = Boolean(doc?.updatedAt ?? doc?.id)

    if (!configurado || !nome || !descricaoCurta) {
      return {
        ...CONFIGURACAO_PADRAO,
        nome: nome ?? CONFIGURACAO_PADRAO.nome,
        descricaoCurta: descricaoCurta ?? CONFIGURACAO_PADRAO.descricaoCurta,
        contato: textoOuNull(doc?.contato),
      }
    }

    return {
      nome,
      descricaoCurta,
      contato: textoOuNull(doc?.contato),
      configurado: true,
    }
  } catch (erro) {
    const mensagem = erro instanceof Error ? erro.message : String(erro)
    console.error(`[conteudo] Falha ao ler ConfiguracoesSite; usando padrão. ${mensagem}`)
    return CONFIGURACAO_PADRAO
  }
}

/**
 * Última imagem enviada para a biblioteca de mídia, cacheada com tag `midia`.
 * Query pública mantida para reaproveitamento nas telas da Fase 4 (a home atual é a jornada).
 */
export async function getUltimaMidia(): Promise<MidiaPublica | null> {
  'use cache'
  cacheTag('midia')
  cacheLife({ stale: 300, revalidate: 300, expire: 600 })

  try {
    const payload = await getPayload({ config })
    const resultado = await payload.find({
      collection: 'midia',
      limit: 1,
      depth: 0,
      sort: '-updatedAt',
      overrideAccess: false,
      draft: false,
    })

    const doc = resultado.docs[0] as DocumentoMidia | undefined
    return doc ? normalizarMidia(doc) : null
  } catch (erro) {
    const mensagem = erro instanceof Error ? erro.message : String(erro)
    console.error(`[conteudo] Falha ao ler Midia; seguindo sem imagem. ${mensagem}`)
    return null
  }
}

const AJUDA_PADRAO: AjudaPublica = {
  titulo: 'Precisa de ajuda agora?',
  texto:
    'Se há risco de fome, de perder a moradia, de violência ou de saúde, a ajuda vem antes de qualquer conta. Consulte os canais oficiais da sua cidade.',
  nota: 'Em uma emergência real, procure os serviços oficiais da sua cidade.',
  primeirosPassos: [],
  lembretes: [],
  canais: [],
}

const SOBRE_PADRAO: SobrePublico = {
  paragrafos: [],
  principios: [],
  aviso:
    'O conteúdo educativo do Manual do BEM não substitui CRAS, Defensoria, Procon, serviços de saúde ou emergência.',
}

/**
 * Artigos publicados, do mais antigo ao mais novo (ordem de ID).
 * Cache com tag `artigos` e TTL de 5 minutos; sem banco devolve lista vazia.
 */
export async function getArtigosPublicos(): Promise<CapituloResumo[]> {
  'use cache'
  cacheTag('artigos')
  cacheLife({ stale: 300, revalidate: 300, expire: 600 })

  try {
    const payload = await getPayload({ config })
    const resultado = await payload.find({
      collection: 'artigos',
      where: { publicado: { equals: true } },
      limit: 200,
      depth: 0,
      sort: 'id',
      overrideAccess: false,
      draft: false,
    })
    return normalizarResumosDeArtigos(resultado.docs)
  } catch (erro) {
    logErroConteudo('Falha ao ler Artigos; usando lista vazia.', erro)
    return []
  }
}

/** Artigo publicado pelo ID numérico público (/artigos/{id}). */
export async function getArtigoPublicoPorId(id: number): Promise<CapituloPublico | null> {
  'use cache'
  cacheTag('artigos')
  cacheLife({ stale: 300, revalidate: 300, expire: 600 })

  if (!Number.isInteger(id) || id <= 0) return null

  try {
    const payload = await getPayload({ config })
    const resultado = await payload.find({
      collection: 'artigos',
      where: { and: [{ id: { equals: id } }, { publicado: { equals: true } }] },
      limit: 1,
      depth: 0,
      overrideAccess: false,
      draft: false,
    })
    return normalizarArtigoPublico(resultado.docs[0])
  } catch (erro) {
    logErroConteudo(`Falha ao ler o artigo ${id}.`, erro)
    return null
  }
}

/** Artigo publicado pelo slug interno (redirecionamento de /capitulos/{slug}). */
export async function getArtigoPublicoPorSlug(slug: string): Promise<CapituloPublico | null> {
  'use cache'
  cacheTag('artigos')
  cacheLife({ stale: 300, revalidate: 300, expire: 600 })

  const limpo = slug.trim()
  if (!limpo) return null

  try {
    const payload = await getPayload({ config })
    const resultado = await payload.find({
      collection: 'artigos',
      where: { and: [{ slug: { equals: limpo } }, { publicado: { equals: true } }] },
      limit: 1,
      depth: 0,
      overrideAccess: false,
      draft: false,
    })
    return normalizarArtigoPublico(resultado.docs[0])
  } catch (erro) {
    logErroConteudo(`Falha ao ler o artigo com slug "${limpo}".`, erro)
    return null
  }
}

/** Conteúdo da página de ajuda e canais de emergência. */
export async function getAjudaPublica(): Promise<AjudaPublica> {
  'use cache'
  cacheTag('ajuda')
  cacheLife({ stale: 300, revalidate: 300, expire: 600 })

  try {
    const payload = await getPayload({ config })
    const doc = await payload.findGlobal({
      slug: 'ajuda',
      depth: 0,
      overrideAccess: false,
      draft: false,
    })
    return normalizarAjuda(doc) ?? AJUDA_PADRAO
  } catch (erro) {
    logErroConteudo('Falha ao ler Ajuda; usando padrão seguro.', erro)
    return AJUDA_PADRAO
  }
}

/** Conteúdo da página Sobre o projeto. */
export async function getSobrePublico(): Promise<SobrePublico> {
  'use cache'
  cacheTag('sobre')
  cacheLife({ stale: 300, revalidate: 300, expire: 600 })

  try {
    const payload = await getPayload({ config })
    const doc = await payload.findGlobal({
      slug: 'sobre',
      depth: 0,
      overrideAccess: false,
      draft: false,
    })
    return normalizarSobre(doc) ?? SOBRE_PADRAO
  } catch (erro) {
    logErroConteudo('Falha ao ler Sobre; usando padrão seguro.', erro)
    return SOBRE_PADRAO
  }
}

/** Perguntas e respostas da página Dúvidas frequentes. */
export async function getDuvidasPublicas(): Promise<DuvidaFrequente[]> {
  'use cache'
  cacheTag('duvidas')
  cacheLife({ stale: 300, revalidate: 300, expire: 600 })

  try {
    const payload = await getPayload({ config })
    const doc = await payload.findGlobal({
      slug: 'duvidas',
      depth: 0,
      overrideAccess: false,
      draft: false,
    })
    return normalizarDuvidas(doc)
  } catch (erro) {
    logErroConteudo('Falha ao ler Duvidas; usando lista vazia.', erro)
    return []
  }
}
