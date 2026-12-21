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

export type BlocoConteudo =
  | {
      tipo: 'paragrafo'
      texto: string
    }
  | {
      tipo: 'facaAgora'
      titulo?: string
      itens: string[]
    }
  | {
      tipo: 'atencao'
      titulo?: string
      texto: string
    }
  | {
      tipo: 'saibaMais'
      titulo?: string
      texto: string
      link?: {
        rotulo: string
        url: string
      }
    }

export type CapituloResumo = {
  slug: string
  titulo: string
  resumo: string
  eixo: string
  topicos: string[]
  tempoLeituraMinutos: number
  revisadoEm: string
}

export type CapituloPublico = CapituloResumo & {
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

export type OpcaoRaioX = {
  valor: string
  titulo: string
  descricao?: string
}
