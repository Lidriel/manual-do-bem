/**
 * Perfil do leitor, condições derivadas e filtro de trechos condicionais.
 * Módulo puro: sem fs, sem Payload, sem variáveis de ambiente ou rede.
 * O perfil fica somente no aparelho do leitor (ver armazenamento.ts).
 */

import type { BlocoConteudo } from '@/lib/conteudo/tipos'

export const VALORES_HABITOS = ['cigarro', 'alcool', 'bets'] as const
export type Habito = (typeof VALORES_HABITOS)[number]

export const VALORES_POR_CAMPO = {
  emergencia: ['risco-alimentar', 'risco-moradia', 'risco-saude', 'risco-pessoal', 'nenhuma'],
  apertoFinanceiro: ['falta-muito', 'fecha-com-aperto', 'empata', 'sobra-pouco'],
  rendaFaixa: ['ate-um-minimo', 'um-a-dois', 'dois-a-quatro', 'acima-de-quatro'],
  moradia: ['aluguel', 'financiamento', 'propria', 'cedida', 'sem-moradia-fixa'],
  moraCom: ['sozinho', 'parceiro', 'familia', 'outros'],
  filhos: ['nenhum', 'um', 'dois-ou-mais'],
  filhoPequeno: ['sim', 'nao'],
  redeApoio: ['sim', 'as-vezes', 'nao'],
  sustentaOutros: ['sim', 'nao'],
  situacaoTrabalho: ['formal', 'informal', 'bicos', 'desempregado', 'aposentado'],
  escalaTrabalho: ['6x1', 'outra'],
  deslocamento: ['curto', 'medio', 'longo'],
  regiao: ['capital', 'metropolitana', 'interior'],
  genero: ['mulher', 'homem', 'outro', 'nao-informar'],
  dividas: ['nenhuma', 'gerenciaveis', 'atrasadas', 'sem-controle'],
  nomeSujo: ['nao', 'sim', 'nao-sei'],
  dividaAgiota: ['nao', 'sim'],
  jaCaiuEmGolpe: ['nao', 'sim', 'nao-sei'],
  problemaSaude: ['nao', 'acompanhamento', 'atrapalha-trabalho', 'afastado'],
  sonho: ['casa-propria', 'negocio-proprio', 'estudar', 'estabilidade', 'outro'],
} as const

type CampoComOpcoes = keyof typeof VALORES_POR_CAMPO

export type Perfil = {
  [Campo in CampoComOpcoes]?: (typeof VALORES_POR_CAMPO)[Campo][number]
} & {
  habitos?: Habito[]
}

export type CampoPerfil = keyof Perfil

export const CONDICOES = [
  { id: 'emergencia', rotulo: 'Sinal de emergência' },
  { id: 'rendaApertada', rotulo: 'O mês está apertado' },
  { id: 'rendaEquilibrada', rotulo: 'O mês está equilibrado' },
  { id: 'baixaRenda', rotulo: 'Renda de até um salário mínimo' },
  { id: 'moraDeAluguel', rotulo: 'Mora de aluguel' },
  { id: 'financiaCasa', rotulo: 'Paga financiamento da casa' },
  { id: 'semMoradiaFixa', rotulo: 'Sem moradia fixa' },
  { id: 'moraSozinho', rotulo: 'Mora sozinho(a)' },
  { id: 'moraComFamilia', rotulo: 'Mora com a família' },
  { id: 'temFilhos', rotulo: 'Tem filhos' },
  { id: 'filhoPequeno', rotulo: 'Tem filho pequeno' },
  { id: 'semRedeApoio', rotulo: 'Não tem com quem deixar os filhos' },
  { id: 'redeApoioParcial', rotulo: 'Rede de apoio instável' },
  { id: 'sustentaOutros', rotulo: 'Sustenta outras pessoas' },
  { id: 'desempregado', rotulo: 'Está sem trabalho' },
  { id: 'trabalhoInformal', rotulo: 'Trabalha sem carteira' },
  { id: 'fazBicos', rotulo: 'Vive de bicos' },
  { id: 'trabalhaComCarteira', rotulo: 'Trabalha com carteira assinada' },
  { id: 'escala6x1', rotulo: 'Trabalha em escala 6x1 ou pesada' },
  { id: 'longoDeslocamento', rotulo: 'Gasta mais de 2h no deslocamento' },
  { id: 'interior', rotulo: 'Mora no interior' },
  { id: 'mulher', rotulo: 'É mulher' },
  { id: 'homem', rotulo: 'É homem' },
  { id: 'fuma', rotulo: 'Fuma' },
  { id: 'bebe', rotulo: 'Consome bebida alcoólica' },
  { id: 'usaBets', rotulo: 'Aposta em bets' },
  { id: 'temHabitoQueSuga', rotulo: 'Tem gasto que suga dinheiro' },
  { id: 'temDividas', rotulo: 'Tem dívidas' },
  { id: 'dividasAtrasadas', rotulo: 'Tem dívidas atrasadas' },
  { id: 'negativado', rotulo: 'Está com nome sujo' },
  { id: 'talvezNegativado', rotulo: 'Não sabe se está negativado' },
  { id: 'dividaAgiota', rotulo: 'Deve para agiota' },
  { id: 'sofreuGolpe', rotulo: 'Já caiu ou quase caiu em golpe' },
  { id: 'saudeAfastaTrabalho', rotulo: 'Problema de saúde atrapalha o trabalho' },
  { id: 'sonhoCasa', rotulo: 'Sonha com a casa própria' },
  { id: 'sonhoNegocio', rotulo: 'Sonha com negócio próprio' },
  { id: 'sonhoEstudo', rotulo: 'Quer estudar' },
  { id: 'sonhoEstabilidade', rotulo: 'Busca estabilidade' },
] as const

export type CondicaoPerfil = (typeof CONDICOES)[number]['id']

const ROTULOS_CONDICAO = Object.fromEntries(
  CONDICOES.map((condicao) => [condicao.id, condicao.rotulo]),
) as Record<CondicaoPerfil, string>

export function rotuloDaCondicao(condicao: CondicaoPerfil): string {
  return ROTULOS_CONDICAO[condicao]
}

function ehRegistro(valor: unknown): valor is Record<string, unknown> {
  return typeof valor === 'object' && valor !== null && !Array.isArray(valor)
}

/**
 * Valida e normaliza um perfil vindo de qualquer fonte (localStorage, estado
 * da sessão ou teste). Campos com valores desconhecidos são descartados.
 */
export function normalizarPerfil(entrada: unknown): Perfil {
  if (!ehRegistro(entrada)) return {}

  const normalizado: Record<string, unknown> = {}

  for (const campo of Object.keys(VALORES_POR_CAMPO) as CampoComOpcoes[]) {
    const valor = entrada[campo]
    const permitidos: readonly string[] = VALORES_POR_CAMPO[campo]
    if (typeof valor === 'string' && permitidos.includes(valor)) {
      normalizado[campo] = valor
    }
  }

  const habitosBrutos = entrada.habitos
  if (Array.isArray(habitosBrutos)) {
    const habitos = Array.from(
      new Set(
        habitosBrutos.filter(
          (valor): valor is Habito =>
            typeof valor === 'string' && (VALORES_HABITOS as readonly string[]).includes(valor),
        ),
      ),
    )
    if (habitos.length > 0) normalizado.habitos = habitos
  }

  return normalizado as Perfil
}

export function perfilTemRespostas(perfil: Perfil): boolean {
  return Object.entries(perfil).some(([, valor]) =>
    Array.isArray(valor) ? valor.length > 0 : valor !== undefined,
  )
}

/**
 * Traduz as respostas do perfil em condições estáveis usadas pelo motor de
 * recomendação e pelos trechos condicionais (`para`) dos capítulos.
 * A ordem do resultado segue sempre o catálogo `CONDICOES`.
 */
export function condicoesDoPerfil(perfil: Perfil): CondicaoPerfil[] {
  const ativas = new Set<CondicaoPerfil>()

  if (perfil.emergencia && perfil.emergencia !== 'nenhuma') {
    ativas.add('emergencia')
  }

  if (perfil.apertoFinanceiro === 'falta-muito' || perfil.apertoFinanceiro === 'fecha-com-aperto') {
    ativas.add('rendaApertada')
  }
  if (perfil.apertoFinanceiro === 'empata' || perfil.apertoFinanceiro === 'sobra-pouco') {
    ativas.add('rendaEquilibrada')
  }

  if (perfil.rendaFaixa === 'ate-um-minimo') ativas.add('baixaRenda')

  if (perfil.moradia === 'aluguel') ativas.add('moraDeAluguel')
  if (perfil.moradia === 'financiamento') ativas.add('financiaCasa')
  if (perfil.moradia === 'sem-moradia-fixa') ativas.add('semMoradiaFixa')

  if (perfil.moraCom === 'sozinho') ativas.add('moraSozinho')
  if (perfil.moraCom === 'familia') ativas.add('moraComFamilia')

  const temFilhos = perfil.filhos === 'um' || perfil.filhos === 'dois-ou-mais'
  if (temFilhos) {
    ativas.add('temFilhos')
    if (perfil.filhoPequeno === 'sim') ativas.add('filhoPequeno')
    if (perfil.redeApoio === 'nao') ativas.add('semRedeApoio')
    if (perfil.redeApoio === 'as-vezes') ativas.add('redeApoioParcial')
  }

  if (perfil.sustentaOutros === 'sim') ativas.add('sustentaOutros')

  if (perfil.situacaoTrabalho === 'desempregado') ativas.add('desempregado')
  if (perfil.situacaoTrabalho === 'informal') ativas.add('trabalhoInformal')
  if (perfil.situacaoTrabalho === 'bicos') ativas.add('fazBicos')
  if (perfil.situacaoTrabalho === 'formal') ativas.add('trabalhaComCarteira')

  if (perfil.escalaTrabalho === '6x1') ativas.add('escala6x1')
  if (perfil.deslocamento === 'longo') ativas.add('longoDeslocamento')
  if (perfil.regiao === 'interior') ativas.add('interior')

  if (perfil.genero === 'mulher') ativas.add('mulher')
  if (perfil.genero === 'homem') ativas.add('homem')

  const habitos = perfil.habitos ?? []
  if (habitos.includes('cigarro')) ativas.add('fuma')
  if (habitos.includes('alcool')) ativas.add('bebe')
  if (habitos.includes('bets')) ativas.add('usaBets')
  if (habitos.length > 0) ativas.add('temHabitoQueSuga')

  if (
    perfil.dividas === 'gerenciaveis' ||
    perfil.dividas === 'atrasadas' ||
    perfil.dividas === 'sem-controle'
  ) {
    ativas.add('temDividas')
  }
  if (perfil.dividas === 'atrasadas' || perfil.dividas === 'sem-controle') {
    ativas.add('dividasAtrasadas')
  }

  if (perfil.nomeSujo === 'sim') ativas.add('negativado')
  if (perfil.nomeSujo === 'nao-sei') ativas.add('talvezNegativado')

  if (perfil.dividaAgiota === 'sim') ativas.add('dividaAgiota')
  if (perfil.jaCaiuEmGolpe === 'sim' || perfil.jaCaiuEmGolpe === 'nao-sei') {
    ativas.add('sofreuGolpe')
  }

  if (perfil.problemaSaude === 'atrapalha-trabalho' || perfil.problemaSaude === 'afastado') {
    ativas.add('saudeAfastaTrabalho')
  }

  if (perfil.sonho === 'casa-propria') ativas.add('sonhoCasa')
  if (perfil.sonho === 'negocio-proprio') ativas.add('sonhoNegocio')
  if (perfil.sonho === 'estudar') ativas.add('sonhoEstudo')
  if (perfil.sonho === 'estabilidade') ativas.add('sonhoEstabilidade')

  return CONDICOES.map((condicao) => condicao.id).filter((id) => ativas.has(id))
}

export type BlocoFiltrado = {
  bloco: BlocoConteudo
  paraVoce: boolean
}

/**
 * Aplica a regra dos trechos condicionais:
 * - bloco sem `para` é geral e sempre aparece;
 * - bloco com `para` aparece se QUALQUER condição listada estiver ativa;
 * - sem perfil (lista vazia), somente blocos gerais aparecem.
 */
export function filtrarBlocosPorPerfil(
  blocos: readonly BlocoConteudo[],
  condicoesAtivas: readonly CondicaoPerfil[],
): BlocoFiltrado[] {
  const ativas = new Set(condicoesAtivas)
  const resultado: BlocoFiltrado[] = []

  for (const bloco of blocos) {
    const para = bloco.para
    if (!para || para.length === 0) {
      resultado.push({ bloco, paraVoce: false })
      continue
    }
    if (para.some((condicao) => ativas.has(condicao))) {
      resultado.push({ bloco, paraVoce: true })
    }
  }

  return resultado
}
