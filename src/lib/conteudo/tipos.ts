import type { CondicaoPerfil } from '@/lib/raio-x/perfil'

/**
 * Tipos públicos de conteúdo do Manual do BEM.
 * Devem permanecer puros: sem imports do Payload, banco ou ambiente de servidor.
 * São a ponte entre o laboratório (dados fictícios) e as rotas reais (CMS).
 */

export type FonteOficial = {
  orgao: string
  titulo: string
  url: string
}

/**
 * Bloco de conteúdo. `para` marca um trecho condicional: o bloco aparece
 * somente para perfis que tenham ao menos uma das condições listadas.
 * Sem `para` (ou lista vazia), o bloco é geral.
 */
type BlocoBase = {
  para?: CondicaoPerfil[]
}

export type BlocoConteudo =
  | ({
      tipo: 'paragrafo'
      texto: string
    } & BlocoBase)
  | ({
      tipo: 'facaAgora'
      titulo?: string
      itens: string[]
    } & BlocoBase)
  | ({
      tipo: 'atencao'
      titulo?: string
      texto: string
    } & BlocoBase)
  | ({
      tipo: 'saibaMais'
      titulo?: string
      texto: string
      link?: {
        rotulo: string
        url: string
      }
    } & BlocoBase)

export type CapituloResumo = {
  /** ID numérico nativo do Payload; é o identificador público em /artigos/{id}. */
  id: number
  /** Slug interno e estável (progresso local, motor e links antigos). */
  slug: string
  titulo: string
  resumo: string
  eixo: string
  topicos: string[]
  tempoLeituraMinutos: number
  revisadoEm: string
}

export type CapituloPublico = CapituloResumo & {
  autor: string
  fontes: FonteOficial[]
  blocos: BlocoConteudo[]
}

export type CanalEmergencia = {
  nome: string
  contato: string
  descricao?: string
  href?: string
}

export type ItemNavegacao = {
  rotulo: string
  href: string
}

/**
 * Item da barra lateral. `enfase` destaca um trecho do rótulo em caixa alta,
 * mantendo o texto acessível completo em `rotulo`.
 */
export type ItemBarraLateral = {
  rotulo: string
  enfase?: string
  href: string
  /** Prefixos de rota que também marcam este item como ativo (ex.: capítulos). */
  tambemAtivoEm?: string[]
}

export type SecaoBarraLateral = {
  itens: ItemBarraLateral[]
}

export type OpcaoRaioX = {
  valor: string
  titulo: string
  descricao?: string
}

export type AjudaPublica = {
  titulo: string
  texto: string
  nota: string
  primeirosPassos: string[]
  lembretes: string[]
  canais: CanalEmergencia[]
}

export type PrincipioSobre = {
  titulo: string
  texto: string
}

export type SobrePublico = {
  paragrafos: string[]
  principios: PrincipioSobre[]
  aviso: string
}

export type DuvidaFrequente = {
  pergunta: string
  resposta: string
}
