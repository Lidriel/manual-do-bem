import config from '@payload-config'
import { cacheLife, cacheTag } from 'next/cache'
import { getPayload } from 'payload'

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
