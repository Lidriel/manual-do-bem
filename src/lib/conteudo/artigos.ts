import type {
  AjudaPublica,
  BlocoConteudo,
  CanalEmergencia,
  CapituloPublico,
  CapituloResumo,
  DuvidaFrequente,
  FonteOficial,
  SobrePublico,
} from './tipos'

import { CONDICOES, type CondicaoPerfil } from '@/lib/raio-x/perfil'
import { ehTopicoSlug } from '@/lib/raio-x/topicos'

/**
 * Normalização dos documentos do Payload para os tipos públicos de conteúdo.
 * Módulo puro: sem Payload, banco, ambiente ou rede.
 */

type Registro = Record<string, unknown>

const CONDICOES_VALIDAS = new Set<string>(CONDICOES.map((condicao) => condicao.id))

function ehRegistro(valor: unknown): valor is Registro {
  return typeof valor === 'object' && valor !== null && !Array.isArray(valor)
}

function texto(valor: unknown): string | null {
  return typeof valor === 'string' && valor.trim().length > 0 ? valor.trim() : null
}

function idNumerico(valor: unknown): number | null {
  const numero = typeof valor === 'number' ? valor : Number(valor)
  return Number.isInteger(numero) && numero > 0 ? numero : null
}

function normalizarData(valor: unknown): string | null {
  const bruto = texto(valor)
  if (!bruto) return null
  if (/^\d{4}-\d{2}-\d{2}/.test(bruto)) return bruto.slice(0, 10)
  const data = new Date(bruto)
  if (Number.isNaN(data.getTime())) return null
  return data.toISOString().slice(0, 10)
}

function normalizarPara(valor: unknown): CondicaoPerfil[] | undefined {
  if (!Array.isArray(valor)) return undefined
  const condicoes = valor.filter(
    (item): item is CondicaoPerfil => typeof item === 'string' && CONDICOES_VALIDAS.has(item),
  )
  return condicoes.length > 0 ? condicoes : undefined
}

function normalizarListaTextos(valor: unknown, chaves: string[] = ['texto']): string[] {
  if (!Array.isArray(valor)) return []
  const textos: string[] = []
  for (const item of valor) {
    if (typeof item === 'string') {
      const limpo = texto(item)
      if (limpo) textos.push(limpo)
      continue
    }
    if (!ehRegistro(item)) continue
    for (const chave of chaves) {
      const limpo = texto(item[chave])
      if (limpo) {
        textos.push(limpo)
        break
      }
    }
  }
  return textos
}

function comPara<T extends Omit<BlocoConteudo, 'para'>>(
  bloco: T,
  para: CondicaoPerfil[] | undefined,
): T & { para?: CondicaoPerfil[] } {
  return para ? { ...bloco, para } : bloco
}

export function normalizarBloco(bruto: unknown): BlocoConteudo | null {
  if (!ehRegistro(bruto)) return null

  const tipo = texto(bruto.blockType) ?? texto(bruto.tipo)
  const para = normalizarPara(bruto.para)

  if (tipo === 'paragrafo') {
    const conteudo = texto(bruto.texto)
    if (!conteudo) return null
    return comPara({ tipo: 'paragrafo', texto: conteudo }, para)
  }

  if (tipo === 'facaAgora') {
    const itens = normalizarListaTextos(bruto.itens, ['texto', 'item'])
    if (itens.length === 0) return null
    const titulo = texto(bruto.titulo)
    return comPara(
      {
        tipo: 'facaAgora',
        ...(titulo ? { titulo } : {}),
        itens,
      },
      para,
    )
  }

  if (tipo === 'atencao') {
    const conteudo = texto(bruto.texto)
    if (!conteudo) return null
    const titulo = texto(bruto.titulo)
    return comPara(
      {
        tipo: 'atencao',
        ...(titulo ? { titulo } : {}),
        texto: conteudo,
      },
      para,
    )
  }

  if (tipo === 'saibaMais') {
    const conteudo = texto(bruto.texto)
    if (!conteudo) return null
    const titulo = texto(bruto.titulo)
    const linkBruto = ehRegistro(bruto.link) ? bruto.link : null
    const rotulo = texto(linkBruto?.rotulo)
    const url = texto(linkBruto?.url)
    return comPara(
      {
        tipo: 'saibaMais',
        ...(titulo ? { titulo } : {}),
        texto: conteudo,
        ...(rotulo && url ? { link: { rotulo, url } } : {}),
      },
      para,
    )
  }

  return null
}

function normalizarFontes(bruto: unknown): FonteOficial[] {
  if (!Array.isArray(bruto)) return []
  const fontes: FonteOficial[] = []
  for (const item of bruto) {
    if (!ehRegistro(item)) continue
    const orgao = texto(item.orgao)
    const titulo = texto(item.titulo)
    const url = texto(item.url)
    if (orgao && titulo && url) fontes.push({ orgao, titulo, url })
  }
  return fontes
}

function normalizarBase(doc: unknown): CapituloResumo | null {
  if (!ehRegistro(doc)) return null
  if (doc.publicado !== true) return null

  const id = idNumerico(doc.id)
  const slug = texto(doc.slug)
  const titulo = texto(doc.titulo)
  const resumo = texto(doc.resumo)
  const eixo = texto(doc.eixo)
  const revisadoEm = normalizarData(doc.revisadoEm)
  const tempo =
    typeof doc.tempoLeituraMinutos === 'number'
      ? doc.tempoLeituraMinutos
      : Number(doc.tempoLeituraMinutos)

  if (!id || !slug || !titulo || !resumo || !eixo || !revisadoEm) return null
  if (!Number.isFinite(tempo) || tempo <= 0) return null

  const topicos = Array.isArray(doc.topicos)
    ? doc.topicos.filter((topico): topico is string => ehTopicoSlug(topico))
    : []

  return {
    id,
    slug,
    titulo,
    resumo,
    eixo,
    topicos,
    tempoLeituraMinutos: tempo,
    revisadoEm,
  }
}

export function normalizarResumoArtigo(doc: unknown): CapituloResumo | null {
  return normalizarBase(doc)
}

export function normalizarArtigoPublico(doc: unknown): CapituloPublico | null {
  const base = normalizarBase(doc)
  if (!base || !ehRegistro(doc)) return null

  const autor = texto(doc.autor) ?? 'Lidriel'
  const fonteBruta = Array.isArray(doc.fontes) ? doc.fontes : []
  const fontes = normalizarFontes(fonteBruta)
  const blocos = (Array.isArray(doc.blocos) ? doc.blocos : [])
    .map(normalizarBloco)
    .filter((bloco): bloco is BlocoConteudo => bloco !== null)

  return {
    ...base,
    autor,
    fontes,
    blocos,
  }
}

export function normalizarResumosDeArtigos(docs: unknown[]): CapituloResumo[] {
  return docs
    .map(normalizarResumoArtigo)
    .filter((resumo): resumo is CapituloResumo => resumo !== null)
}

function normalizarCanais(bruto: unknown): CanalEmergencia[] {
  if (!Array.isArray(bruto)) return []
  const canais: CanalEmergencia[] = []
  for (const item of bruto) {
    if (!ehRegistro(item)) continue
    const nome = texto(item.nome)
    const contato = texto(item.contato)
    if (!nome || !contato) continue
    const descricao = texto(item.descricao)
    const href = texto(item.href)
    canais.push({
      nome,
      contato,
      ...(descricao ? { descricao } : {}),
      ...(href ? { href } : {}),
    })
  }
  return canais
}

export function normalizarAjuda(doc: unknown): AjudaPublica | null {
  if (!ehRegistro(doc)) return null

  const titulo = texto(doc.titulo)
  const conteudo = texto(doc.texto)
  const nota = texto(doc.nota)
  if (!titulo || !conteudo || !nota) return null

  return {
    titulo,
    texto: conteudo,
    nota,
    primeirosPassos: normalizarListaTextos(doc.primeirosPassos),
    lembretes: normalizarListaTextos(doc.lembretes),
    canais: normalizarCanais(doc.canais),
  }
}

export function normalizarSobre(doc: unknown): SobrePublico | null {
  if (!ehRegistro(doc)) return null

  const paragrafos = normalizarListaTextos(doc.paragrafos)
  const aviso = texto(doc.aviso)
  if (paragrafos.length === 0 || !aviso) return null

  const principios: SobrePublico['principios'] = []
  if (Array.isArray(doc.principios)) {
    for (const item of doc.principios) {
      if (!ehRegistro(item)) continue
      const titulo = texto(item.titulo)
      const conteudo = texto(item.texto)
      if (titulo && conteudo) principios.push({ titulo, texto: conteudo })
    }
  }

  return { paragrafos, principios, aviso }
}

export function normalizarDuvidas(doc: unknown): DuvidaFrequente[] {
  if (!ehRegistro(doc) || !Array.isArray(doc.itens)) return []
  const duvidas: DuvidaFrequente[] = []
  for (const item of doc.itens) {
    if (!ehRegistro(item)) continue
    const pergunta = texto(item.pergunta)
    const resposta = texto(item.resposta)
    if (pergunta && resposta) duvidas.push({ pergunta, resposta })
  }
  return duvidas
}
