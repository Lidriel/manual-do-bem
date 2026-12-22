import type { CapituloPublico, CapituloResumo, FonteOficial } from '@/lib/conteudo/tipos'

/**
 * Conteúdo fictício de demonstração, usado na vitrine do laboratório e como origem
 * da semeadura do CMS (scripts/semear-conteudo.ts, que remove os avisos de demo).
 * Em src/, só pode ser importado por src/components/admin/LaboratorioAdmin.tsx
 * (há teste estático); o script de seed fica fora de src/.
 *
 * Os tópicos usam os slugs canônicos de src/lib/raio-x/topicos.ts.
 * Blocos com `para` são trechos condicionais (ver docs/FLUXO-ADAPTATIVO.md).
 */

const fonteDemo = (caminho: string): FonteOficial => ({
  orgao: 'Fonte de demonstração',
  titulo: 'Documento fictício de demonstração',
  url: `https://example.org/${caminho}`,
})

type CapituloDemo = Omit<CapituloPublico, 'id' | 'autor'>

const CAPITULOS_DEMO_BRUTOS: CapituloDemo[] = [
  {
    slug: 'quando-o-mes-nao-fecha',
    titulo: 'Quando o mês não fecha: os primeiros passos',
    resumo:
      'Um roteiro curto para respirar, entender o que é urgente e organizar as contas sem culpa.',
    eixo: 'Sobrevivência',
    topicos: ['orcamento', 'cortar-assinaturas'],
    tempoLeituraMinutos: 6,
    revisadoEm: '2026-12-10',
    fontes: [fonteDemo('orcamento-exemplo'), fonteDemo('assinaturas-exemplo')],
    blocos: [
      {
        tipo: 'paragrafo',
        texto:
          'Quando o dinheiro não cobre o mês inteiro, a primeira reação costuma ser tentar resolver tudo ao mesmo tempo. Este capítulo de exemplo mostra outra ordem possível: primeiro o que não pode esperar, depois o que pode ser negociado e, por último, o que ajuda a respirar.',
      },
      {
        tipo: 'atencao',
        titulo: 'Antes de tudo',
        texto:
          'Texto fictício de demonstração. Se faltar comida, moradia ou houver risco à saúde, procure os serviços de assistência e emergência da sua cidade antes de pensar em dívidas.',
        para: ['emergencia'],
      },
      {
        tipo: 'paragrafo',
        texto:
          'Liste em uma folha ou no celular as despesas do mês e marque aquelas que, se atrasarem, tiram algo essencial da sua casa. O objetivo não é julgar gastos: é separar o que é prioridade do que pode esperar uma conversa.',
      },
      {
        tipo: 'facaAgora',
        titulo: 'Faça agora (exemplo)',
        itens: [
          'Anote as despesas essenciais dos próximos 30 dias.',
          'Veja quais contas podem ser renegociadas ou parceladas.',
          'Guarde os comprovantes e protocolos de cada conversa.',
        ],
      },
      {
        tipo: 'paragrafo',
        texto:
          'Se o dinheiro está faltando antes da metade do mês, comece pelas contas que garantem comida, moradia e transporte até o trabalho. O resto entra numa lista de espera.',
        para: ['rendaApertada'],
      },
      {
        tipo: 'paragrafo',
        texto:
          'Morando sozinho(a), cada despesa fixa pesa só sobre você. Vale revisar uma conta por semana e conferir se existe tarifa social ou desconto para o seu caso.',
        para: ['moraSozinho'],
      },
      {
        tipo: 'paragrafo',
        texto:
          'Quando a casa é dividida com a família, uma conversa curta sobre quem paga o quê evita que uma pessoa carregue tudo sem perceber.',
        para: ['moraComFamilia'],
      },
      {
        tipo: 'paragrafo',
        texto:
          'Com filhos em casa, os gastos de escola, comida e cuidado entram como prioridade. Anote-os primeiro e veja o que sobra para o resto.',
        para: ['temFilhos'],
      },
      {
        tipo: 'facaAgora',
        titulo: 'Cortar sem perder o essencial',
        itens: [
          'Liste assinaturas e serviços que se renovam sozinhos.',
          'Cancele o que você não usou nos últimos 30 dias.',
          'Ligue e peça para trocar tarifas mais caras por pacotes básicos.',
        ],
        para: ['rendaApertada', 'baixaRenda'],
      },
      {
        tipo: 'saibaMais',
        titulo: 'Saiba mais',
        texto:
          'Este é um bloco de demonstração para validar leitura, contraste e espaçamento no celular.',
        link: {
          rotulo: 'Ver exemplo de link',
          url: 'https://example.org/saiba-mais',
        },
      },
    ],
  },
  {
    slug: 'socorro-emergencia',
    titulo: 'Primeiro socorro: o que fazer quando o risco é agora',
    resumo:
      'Um caminho curto para quando falta comida, moradia ou segurança: buscar ajuda antes de qualquer conta.',
    eixo: 'Sobrevivência',
    topicos: ['socorro'],
    tempoLeituraMinutos: 4,
    revisadoEm: '2026-12-12',
    fontes: [fonteDemo('socorro-exemplo')],
    blocos: [
      {
        tipo: 'paragrafo',
        texto:
          'Conteúdo fictício de demonstração. Se existe risco agora — fome, despejo, violência ou falta de atendimento de saúde — a prioridade é buscar ajuda imediata. Dívidas, contas e planos ficam para depois.',
      },
      {
        tipo: 'facaAgora',
        titulo: 'Enquanto busca ajuda (exemplo)',
        itens: [
          'Ligue para um canal oficial de emergência da sua cidade.',
          'Procure o CRAS ou a Defensoria mais próxima.',
          'Avise uma pessoa de confiança onde você está.',
        ],
      },
      {
        tipo: 'atencao',
        titulo: 'Risco de perder a moradia',
        texto:
          'Se há ordem de despejo ou ameaça de ficar sem lugar para dormir, procure a Defensoria Pública ou o conselho de assistência social antes de assinar qualquer acordo.',
        para: ['emergencia'],
      },
      {
        tipo: 'atencao',
        titulo: 'Falta de comida em casa',
        texto:
          'Se a comida acabou, o primeiro passo são os programas municipais de assistência e doações da sua região. Isso não é vergonha: é proteção básica.',
        para: ['emergencia'],
      },
      {
        tipo: 'saibaMais',
        titulo: 'Canais oficiais',
        texto:
          'Na versão real, este bloco reúne canais oficiais de emergência atualizados no CMS. Aqui os contatos são fictícios.',
      },
    ],
  },
  {
    slug: 'beneficios-e-tarifas',
    titulo: 'Benefícios e tarifas sociais que costumam ser esquecidos',
    resumo: 'Programas, descontos e tarifas reduzidas que podem aliviar as contas já neste mês.',
    eixo: 'Sobrevivência',
    topicos: ['beneficios-e-tarifas'],
    tempoLeituraMinutos: 5,
    revisadoEm: '2026-12-09',
    fontes: [fonteDemo('beneficios-exemplo')],
    blocos: [
      {
        tipo: 'paragrafo',
        texto:
          'Conteúdo fictício de demonstração. Existem benefícios sociais, descontos de energia, água e transporte que não aparecem sozinhos: é preciso pedir e manter os cadastros atualizados.',
      },
      {
        tipo: 'facaAgora',
        titulo: 'Cheque a sua lista (exemplo)',
        itens: [
          'Pergunte no CRAS quais benefícios estão disponíveis no seu município.',
          'Peça a tarifa social de energia e água no nome de quem paga a conta.',
          'Confira se o Cadastro Único da sua família está em dia.',
        ],
      },
      {
        tipo: 'paragrafo',
        texto:
          'Se a sua renda é de até um salário mínimo, você provavelmente se encaixa em mais de um programa. Vale levar os documentos da casa ao CRAS em uma única visita.',
        para: ['baixaRenda'],
      },
      {
        tipo: 'paragrafo',
        texto:
          'Com o mês apertado, cada desconto na conta fixa libera dinheiro para comida e transporte. Comece pelas contas de maior valor.',
        para: ['rendaApertada'],
      },
      {
        tipo: 'paragrafo',
        texto:
          'No interior, alguns atendimentos ficam concentrados na cidade maior. Ligue antes para conferir documentos, horários e se há atendimento itinerante.',
        para: ['interior'],
      },
      {
        tipo: 'paragrafo',
        texto:
          'Sem moradia fixa, procure o CRAS com o endereço de um abrigo ou de uma pessoa de referência. O atendimento não exige comprovante de residência fixo.',
        para: ['semMoradiaFixa'],
      },
      {
        tipo: 'paragrafo',
        texto:
          'Quando você sustenta outras pessoas, confira se elas também entram no cadastro familiar. Isso pode aumentar o valor do benefício.',
        para: ['sustentaOutros'],
      },
    ],
  },
  {
    slug: 'renda-extra-e-bicos',
    titulo: 'Renda extra, bicos e o preço justo do seu trabalho',
    resumo:
      'Como encontrar uma renda a mais, precificar o que você vende e formalizar o que já faz.',
    eixo: 'Trabalho e renda',
    topicos: ['renda-extra', 'precificacao', 'mei'],
    tempoLeituraMinutos: 6,
    revisadoEm: '2026-12-09',
    fontes: [fonteDemo('renda-extra-exemplo')],
    blocos: [
      {
        tipo: 'paragrafo',
        texto:
          'Conteúdo fictício de demonstração. Uma renda extra, mesmo pequena, pode abrir espaço no mês. Bicos, vendas simples e serviços de bairro são caminhos comuns para começar sem investir muito.',
      },
      {
        tipo: 'facaAgora',
        titulo: 'Escolha um serviço para começar (exemplo)',
        itens: [
          'Liste três coisas que você já sabe fazer e alguém perto de você precisa.',
          'Calcule o custo do material antes de dizer o preço.',
          'Comece com um horário fixo por semana e avalie o retorno.',
        ],
      },
      {
        tipo: 'paragrafo',
        texto:
          'Para precificar comida ou produtos, some material, gás, embalagem e seu tempo. O preço final precisa cobrar tudo isso antes de virar lucro.',
        para: ['fazBicos', 'trabalhoInformal'],
      },
      {
        tipo: 'paragrafo',
        texto:
          'Vivendo de bicos, separar um caderno com os ganhos e gastos de cada trabalho ajuda a saber quais valem mais a pena.',
        para: ['fazBicos'],
      },
      {
        tipo: 'paragrafo',
        texto:
          'Trabalhando sem carteira, abrir um MEI pode dar nota fiscal, acesso a benefícios e mais confiança para vender a empresas.',
        para: ['trabalhoInformal'],
      },
      {
        tipo: 'paragrafo',
        texto:
          'No interior, feiras, grupos de bairro e entregas locais costumam ser o melhor começo. Fale com quem já vende para entender o movimento da cidade.',
        para: ['interior'],
      },
      {
        tipo: 'paragrafo',
        texto:
          'Sem trabalho fixo, comece por serviços que pagam no mesmo dia e usam o que você já tem. O objetivo inicial é renda rápido, sem nova dívida.',
        para: ['desempregado'],
      },
    ],
  },
  {
    slug: 'curriculo-e-emprego',
    titulo: 'Currículo e emprego: portas que abrem mais rápido',
    resumo:
      'Um currículo objetivo, onde procurar vagas básicas e cursos gratuitos que ajudam a passar.',
    eixo: 'Trabalho e renda',
    topicos: ['curriculo', 'emprego-basico', 'cursos-rapidos'],
    tempoLeituraMinutos: 6,
    revisadoEm: '2026-12-07',
    fontes: [fonteDemo('emprego-exemplo')],
    blocos: [
      {
        tipo: 'paragrafo',
        texto:
          'Conteúdo fictício de demonstração. Um currículo simples, com uma página, já basta para a maioria das vagas básicas. O que ajuda é mostrar experiência, disponibilidade e vontade de aprender.',
      },
      {
        tipo: 'facaAgora',
        titulo: 'Monte em uma página (exemplo)',
        itens: [
          'Nome, telefone e e-mail no topo.',
          'Experiências, mesmo informais, com o que você fazia em cada uma.',
          'Cursos ou habilidades que combinam com a vaga.',
        ],
      },
      {
        tipo: 'paragrafo',
        texto:
          'Sem trabalho agora, vale bater em portas de comércio, indústria, obras e serviços da sua região. Muitas vagas aparecem primeiro no balcão e no grupo da cidade.',
        para: ['desempregado'],
      },
      {
        tipo: 'paragrafo',
        texto:
          'Cursos rápidos e gratuitos de atendimento, informática básica, vendas ou cozinha costumam durar poucas semanas e já ajudam na entrevista.',
        para: ['desempregado', 'interior'],
      },
      {
        tipo: 'paragrafo',
        texto:
          'Trabalhando sem carteira, sua experiência de venda ou serviço já vale como experiência. Descreva com clareza o que você fazia no dia a dia.',
        para: ['trabalhoInformal'],
      },
      {
        tipo: 'paragrafo',
        texto:
          'Algumas vagas têm programas específicos para mulheres. Pergunte no posto de atendimento ou na agência de emprego da sua cidade.',
        para: ['mulher'],
      },
    ],
  },
  {
    slug: 'golpes-financeiros',
    titulo: 'Golpes financeiros: como reconhecer antes de perder dinheiro',
    resumo:
      'Os sinais mais comuns de fraude e o que fazer se você já caiu ou quase caiu em um golpe.',
    eixo: 'Armadilhas e hábitos',
    topicos: ['golpes-financeiros'],
    tempoLeituraMinutos: 5,
    revisadoEm: '2026-12-11',
    fontes: [fonteDemo('golpes-exemplo')],
    blocos: [
      {
        tipo: 'paragrafo',
        texto:
          'Conteúdo fictício de demonstração. Promessa de dinheiro fácil, pressa para decidir e pedido de senha ou código são os três sinais mais comuns de golpe.',
      },
      {
        tipo: 'atencao',
        titulo: 'Desconfie de pressa',
        texto:
          'Nenhum banco, governo ou loja de confiança pede senha, código por mensagem ou pagamento imediato para liberar dinheiro. Pare, respire e confirme por outro canal.',
      },
      {
        tipo: 'facaAgora',
        titulo: 'Se você caiu ou quase caiu (exemplo)',
        itens: [
          'Registre boletim de ocorrência o quanto antes.',
          'Avise o banco e peça o bloqueio dos meios de pagamento.',
          'Guarde conversas, prints e comprovantes.',
        ],
        para: ['sofreuGolpe'],
      },
      {
        tipo: 'paragrafo',
        texto:
          'Quem promete aposta garantida também está vendendo ilusão. Desconfie de grupos que mostram ganhos e pedem depósitos rápidos.',
        para: ['usaBets'],
      },
      {
        tipo: 'saibaMais',
        titulo: 'Onde denunciar',
        texto:
          'Na versão real, este bloco lista os canais oficiais de denúncia. Aqui é apenas um exemplo fictício.',
        link: {
          rotulo: 'Ver exemplo de canal',
          url: 'https://example.org/denuncia-exemplo',
        },
      },
    ],
  },
  {
    slug: 'renegociar-dividas',
    titulo: 'Renegociar dívidas sem cair em juros maiores',
    resumo: 'Como listar o que deve, comparar propostas e pedir condições que caibam no mês.',
    eixo: 'Dívidas e crédito',
    topicos: ['renegociar-dividas'],
    tempoLeituraMinutos: 5,
    revisadoEm: '2026-12-10',
    fontes: [fonteDemo('dividas-exemplo')],
    blocos: [
      {
        tipo: 'paragrafo',
        texto:
          'Conteúdo fictício de demonstração. Antes de negociar, liste todas as dívidas com valor, juros e situação. Saber o total evita aceitar uma parcela que não cabe no mês.',
      },
      {
        tipo: 'facaAgora',
        titulo: 'Prepare a conversa (exemplo)',
        itens: [
          'Anote o valor original de cada dívida e quanto já foi pago.',
          'Peça a proposta por escrito, com juros e prazo.',
          'Só aceite a parcela que cabe no seu orçamento.',
        ],
      },
      {
        tipo: 'paragrafo',
        texto:
          'Com dívidas atrasadas, priorize as que cobram juros mais altos, como cartão e cheque especial. Elas crescem mais rápido e podem ser negociadas primeiro.',
        para: ['dividasAtrasadas'],
      },
      {
        tipo: 'paragrafo',
        texto:
          'Se o nome já está sujo, renegociar também ajuda a combinar a retirada da negativação depois do pagamento. Peça essa condição por escrito.',
        para: ['negativado'],
      },
      {
        tipo: 'paragrafo',
        texto:
          'Com o mês apertado, negocie prazos mais longos antes de aceitar uma parcela alta. É melhor um acordo que você consegue cumprir do que um acordo que atrasa de novo.',
        para: ['rendaApertada'],
      },
      {
        tipo: 'paragrafo',
        texto:
          'Ter dívidas não faz de você uma pessoa pior. O foco é organizar o que dá para pagar hoje e proteger o essencial primeiro.',
        para: ['temDividas'],
      },
    ],
  },
  {
    slug: 'nome-sujo',
    titulo: 'Limpar o nome sujo: primeiro entender, depois resolver',
    resumo: 'Como consultar o CPF de graça, reconhecer cobranças indevidas e combinar o pagamento.',
    eixo: 'Dívidas e crédito',
    topicos: ['nome-sujo'],
    tempoLeituraMinutos: 4,
    revisadoEm: '2026-12-08',
    fontes: [fonteDemo('nome-sujo-exemplo')],
    blocos: [
      {
        tipo: 'paragrafo',
        texto:
          'Conteúdo fictício de demonstração. O nome sujo é uma negativação por dívida atrasada. Consultar a situação do CPF é gratuito e o primeiro passo para saber o que está acontecendo.',
      },
      {
        tipo: 'facaAgora',
        titulo: 'Comece por aqui (exemplo)',
        itens: [
          'Consulte o CPF nos canais oficiais de proteção ao crédito.',
          'Anote cada empresa que aparece e o valor cobrado.',
          'Cobre por escrito a dívida que já foi paga ou que você não reconhece.',
        ],
      },
      {
        tipo: 'paragrafo',
        texto:
          'Se o nome já está negativado, comece pelas dívidas menores. Limpar uma delas já reduz o peso e mostra que o processo tem saída.',
        para: ['negativado'],
      },
      {
        tipo: 'paragrafo',
        texto:
          'Quando você não sabe se está negativado, vale consultar antes de pedir crédito. Assim você não é surpreendido por juros mais altos ou pela recusa.',
        para: ['talvezNegativado'],
      },
      {
        tipo: 'paragrafo',
        texto:
          'Com dívidas atrasadas, evite renegociar todas de uma vez em parcelas que não cabem no mês. Um acordo por vez costuma ser mais seguro.',
        para: ['dividasAtrasadas'],
      },
    ],
  },
  {
    slug: 'dividas-com-agiota',
    titulo: 'Dívidas com agiota: proteção antes de qualquer pagamento',
    resumo: 'Entender o risco, buscar apoio e não negociar sozinho quando há ameaça.',
    eixo: 'Dívidas e crédito',
    topicos: ['dividas-com-agiota'],
    tempoLeituraMinutos: 4,
    revisadoEm: '2026-12-12',
    fontes: [fonteDemo('agiota-exemplo')],
    blocos: [
      {
        tipo: 'atencao',
        titulo: 'Sua segurança vem primeiro',
        texto:
          'Conteúdo fictício de demonstração. Se você deve para agiota ou para alguém que cobra com ameaça, procure a Defensoria Pública e a delegacia. Ninguém deve enfrentar isso sozinho.',
      },
      {
        tipo: 'facaAgora',
        titulo: 'Passos de proteção (exemplo)',
        itens: [
          'Guarde provas de ameaças e de valores já pagos.',
          'Avise pessoas de confiança sobre a situação.',
          'Procure orientação jurídica gratuita antes de fazer novo acordo.',
        ],
      },
      {
        tipo: 'paragrafo',
        texto:
          'Cobrança com ameaça é crime. Você não é obrigado(a) a negociar com quem te ameaça nem a aceitar juros absurdos.',
        para: ['dividaAgiota'],
      },
      {
        tipo: 'paragrafo',
        texto:
          'Se você já caiu em golpe antes, redobre a atenção com promessas de empréstimo fácil que pedem depósito antecipado.',
        para: ['sofreuGolpe'],
      },
      {
        tipo: 'paragrafo',
        texto:
          'No interior, procure primeiro a unidade da Defensoria ou o conselho tutelar da cidade para saber onde denunciar com segurança.',
        para: ['interior'],
      },
    ],
  },
  {
    slug: 'vicios-e-bets',
    titulo: 'Vícios e bets: recuperar o dinheiro e o descanso',
    resumo:
      'Um caminho sem julgamento para reduzir gastos que sugam o orçamento e cuidar da saúde.',
    eixo: 'Armadilhas e hábitos',
    topicos: ['vicios-e-bets'],
    tempoLeituraMinutos: 5,
    revisadoEm: '2026-12-11',
    fontes: [fonteDemo('habitos-exemplo')],
    blocos: [
      {
        tipo: 'paragrafo',
        texto:
          'Conteúdo fictício de demonstração. Cigarro, bebida e apostas costumam pesar duas vezes: no bolso e na saúde. Reduzir aos poucos já libera dinheiro e espaço na rotina.',
      },
      {
        tipo: 'facaAgora',
        titulo: 'Comece pequeno (exemplo)',
        itens: [
          'Anote quanto foi gasto em um mês para enxergar o total.',
          'Bloqueie limites e notificações nos aplicativos de aposta.',
          'Procure grupos de apoio gratuitos na sua cidade ou online.',
        ],
      },
      {
        tipo: 'paragrafo',
        texto:
          'Com apostas e bets, a dica é cortar o acesso: app bloqueado, limite de gasto e cartão fora das compras por impulso.',
        para: ['usaBets'],
      },
      {
        tipo: 'paragrafo',
        texto:
          'Com cigarro, vale combinar uma redução gradual ou buscar apoio gratuito de saúde na rede pública.',
        para: ['fuma'],
      },
      {
        tipo: 'paragrafo',
        texto:
          'Com bebida, observe em quais momentos ela aparece e escolha uma alternativa para esses horários.',
        para: ['bebe'],
      },
      {
        tipo: 'paragrafo',
        texto:
          'Qualquer que seja o gasto que suga seu dinheiro, o importante é começar com um passo possível e sem culpa.',
        para: ['temHabitoQueSuga'],
      },
    ],
  },
  {
    slug: 'creche-e-rede-de-apoio',
    titulo: 'Creche e rede de apoio: espaço para trabalhar com tranquilidade',
    resumo:
      'Como procurar vaga em creche, organizar apoio familiar e conhecer direitos de quem tem filhos.',
    eixo: 'Família, moradia e mobilidade',
    topicos: ['creche-e-rede-de-apoio'],
    tempoLeituraMinutos: 5,
    revisadoEm: '2026-12-09',
    fontes: [fonteDemo('creche-exemplo')],
    blocos: [
      {
        tipo: 'paragrafo',
        texto:
          'Conteúdo fictício de demonstração. Encontrar onde deixar os filhos com segurança é condição para trabalhar e estudar. Creches públicas, apoiadores e vizinhos podem fazer parte dessa rede.',
      },
      {
        tipo: 'facaAgora',
        titulo: 'Monte a sua rede (exemplo)',
        itens: [
          'Pergunte na prefeitura ou no CRAS como está a fila da creche.',
          'Liste duas ou três pessoas de confiança para emergências.',
          'Combine horários e contribuições com antecedência.',
        ],
      },
      {
        tipo: 'paragrafo',
        texto:
          'Com filho pequeno, cadastre a criança na creche pública o quanto antes. Vale perguntar todos os meses sobre a fila e os documentos necessários.',
        para: ['filhoPequeno'],
      },
      {
        tipo: 'paragrafo',
        texto:
          'Sem rede de apoio, procure programas de cuidado, creches e organizações comunitárias da sua região. Deixar isso organizado evita faltar ao trabalho.',
        para: ['semRedeApoio'],
      },
      {
        tipo: 'paragrafo',
        texto:
          'Com uma rede de apoio instável, tenha mais de uma opção de cuidado e informe no trabalho quando houver mudança de rotina.',
        para: ['redeApoioParcial'],
      },
      {
        tipo: 'paragrafo',
        texto:
          'Trabalhando com carteira assinada, confira seus direitos de licença e horários. Falar com o setor de pessoal pode abrir ajustes possíveis.',
        para: ['trabalhaComCarteira'],
      },
      {
        tipo: 'paragrafo',
        texto:
          'Mulheres costumam concentrar o cuidado com os filhos. Dividir tarefas e pedir apoio por escrito ajuda a não carregar tudo sozinha.',
        para: ['mulher'],
      },
      {
        tipo: 'paragrafo',
        texto:
          'Pais também têm direito a licença e a participar do cuidado. Assumir a rotina em casa alivia a parceria e fortalece a rede.',
        para: ['homem'],
      },
    ],
  },
  {
    slug: 'imposto-familiar',
    titulo: 'Sustentar outras pessoas: organizar o apoio familiar',
    resumo:
      'Como dividir custos, combinar limites e cuidar de quem depende da sua renda sem se sobrecarregar.',
    eixo: 'Família, moradia e mobilidade',
    topicos: ['imposto-familiar'],
    tempoLeituraMinutos: 5,
    revisadoEm: '2026-12-08',
    fontes: [fonteDemo('familia-exemplo')],
    blocos: [
      {
        tipo: 'paragrafo',
        texto:
          'Conteúdo fictício de demonstração. Quando outras pessoas dependem da sua renda, o apoio vira uma parte importante do orçamento. Colocar os valores no papel evita que tudo pese só sobre você.',
      },
      {
        tipo: 'facaAgora',
        titulo: 'Alinhe com a família (exemplo)',
        itens: [
          'Liste quanto e para quem você contribui por mês.',
          'Combine o que é apoio fixo e o que é ajuda pontual.',
          'Veja se alguma pessoa dependente pode ter renda ou benefício próprio.',
        ],
      },
      {
        tipo: 'paragrafo',
        texto:
          'Quem sustenta outros familiares precisa reservar um mínimo para si também. O cuidado com os outros não pode zerar a sua comida e o seu transporte.',
        para: ['sustentaOutros'],
      },
      {
        tipo: 'paragrafo',
        texto:
          'Com o mês apertado, combine com a família quais apoios são essenciais agora e quais podem esperar. Conversar antes evita conflitos e dívidas.',
        para: ['rendaApertada'],
      },
      {
        tipo: 'paragrafo',
        texto:
          'Mulheres que sustentam a casa costumam acumular também o cuidado. Dividir responsabilidades entre as pessoas da família é parte da solução.',
        para: ['mulher'],
      },
    ],
  },
  {
    slug: 'fundo-de-emergencia',
    titulo: 'Fundo de emergência e uma reserva maior para respirar',
    resumo: 'Quanto guardar, onde guardar e como começar pequeno sem abrir mão do essencial.',
    eixo: 'Crescimento e propósito',
    topicos: ['fundo-de-emergencia', 'reserva-maior'],
    tempoLeituraMinutos: 5,
    revisadoEm: '2026-12-10',
    fontes: [fonteDemo('reserva-exemplo')],
    blocos: [
      {
        tipo: 'paragrafo',
        texto:
          'Conteúdo fictício de demonstração. O fundo de emergência é um dinheiro separado para imprevistos: conserto, remédio, mês sem trabalho. Começa pequeno e cresce aos poucos.',
      },
      {
        tipo: 'facaAgora',
        titulo: 'Comece com uma meta pequena (exemplo)',
        itens: [
          'Defina um valor mensal que caiba no orçamento.',
          'Separe o dinheiro em uma conta ou poupança fácil de resgatar.',
          'Use só para imprevistos e reponha depois.',
        ],
      },
      {
        tipo: 'paragrafo',
        texto:
          'Com o mês equilibrado, guardar um pouco antes de gastar é o que faz a reserva crescer. Comece com um percentual pequeno da renda.',
        para: ['rendaEquilibrada'],
      },
      {
        tipo: 'paragrafo',
        texto:
          'Com renda de até um salário mínimo, a meta pode começar com um valor simbólico por semana. Constância importa mais do que tamanho.',
        para: ['baixaRenda'],
      },
      {
        tipo: 'paragrafo',
        texto:
          'Com filhos, a reserva protege a rotina da casa em emergências. Vale envolver a família na meta e comemorar cada etapa.',
        para: ['temFilhos'],
      },
      {
        tipo: 'paragrafo',
        texto:
          'Se você busca estabilidade e tranquilidade, ampliar a reserva para alguns meses de despesas é o próximo passo natural.',
        para: ['sonhoEstabilidade'],
      },
    ],
  },
  {
    slug: 'trabalho-e-carreira',
    titulo: 'Trabalho e carreira: sair da escala pesada e crescer',
    resumo:
      'Direitos em escalas 6x1, ferramentas de trabalho, troca de emprego e próximos passos de carreira.',
    eixo: 'Trabalho e renda',
    topicos: ['trocar-de-emprego', 'ferramentas-de-trabalho', 'escala-6x1', 'carreira-e-negocio'],
    tempoLeituraMinutos: 6,
    revisadoEm: '2026-12-10',
    fontes: [fonteDemo('carreira-exemplo')],
    blocos: [
      {
        tipo: 'paragrafo',
        texto:
          'Conteúdo fictício de demonstração. Mudar de emprego ou de escala é um processo: entender seus direitos, organizar ferramentas e planejar o próximo passo antes de pedir demissão.',
      },
      {
        tipo: 'facaAgora',
        titulo: 'Planeje antes de mudar (exemplo)',
        itens: [
          'Anote o que você ganha hoje e o que gostaria de ganhar.',
          'Atualize o currículo e converse com colegas de outras empresas.',
          'Só saia do emprego atual com uma alternativa garantida ou reserva.',
        ],
      },
      {
        tipo: 'paragrafo',
        texto:
          'Em escala 6x1, você tem direitos sobre jornada, folgas e horas extras. Conhecer as regras ajuda a negociar e a planejar uma saída com segurança.',
        para: ['escala6x1'],
      },
      {
        tipo: 'paragrafo',
        texto:
          'Trabalhando com carteira assinada e com o mês apertado, vale procurar vagas com remuneração melhor antes de pedir desligamento. Conhecer seus direitos faz parte do planejamento.',
        para: ['trabalhaComCarteira'],
      },
      {
        tipo: 'paragrafo',
        texto:
          'Vivendo de bicos ou sem carteira, ferramentas e materiais de trabalho podem aumentar o que você produz. Compre só o essencial e com dinheiro à vista.',
        para: ['fazBicos', 'trabalhoInformal'],
      },
      {
        tipo: 'paragrafo',
        texto:
          'Se o seu sonho é ter o próprio negócio, comece testando a ideia em pequena escala, sem largar a renda atual de uma vez.',
        para: ['sonhoNegocio'],
      },
      {
        tipo: 'paragrafo',
        texto:
          'Se o seu sonho é estudar, procure cursos técnicos e gratuitos na área que combina com o seu trabalho e use o tempo da semana com metas pequenas.',
        para: ['sonhoEstudo'],
      },
    ],
  },
  {
    slug: 'transporte-e-trabalho',
    titulo: 'Tempo no transporte: recuperar horas e dinheiro',
    resumo:
      'Como reduzir o custo do deslocamento e usar melhor as horas entre a casa e o trabalho.',
    eixo: 'Família, moradia e mobilidade',
    topicos: ['transporte'],
    tempoLeituraMinutos: 4,
    revisadoEm: '2026-12-08',
    fontes: [fonteDemo('transporte-exemplo')],
    blocos: [
      {
        tipo: 'paragrafo',
        texto:
          'Conteúdo fictício de demonstração. Passar mais de duas horas por dia no transporte cansa, custa dinheiro e rouba tempo de descanso e família. Alguns ajustes simples podem reduzir esse peso.',
      },
      {
        tipo: 'facaAgora',
        titulo: 'Teste alternativas (exemplo)',
        itens: [
          'Compare tempo e custo de dois caminhos diferentes.',
          'Veja se existe bilhete único, passe estudante ou tarifa social.',
          'Negocie horários flexíveis ou home office quando possível.',
        ],
      },
      {
        tipo: 'paragrafo',
        texto:
          'Com deslocamento longo todos os dias, vale conversar com o trabalho sobre horários e usar o tempo do trajeto para descansar ou estudar.',
        para: ['longoDeslocamento'],
      },
      {
        tipo: 'paragrafo',
        texto:
          'No interior, o transporte intermunicipal pode ter poucos horários. Confirme tabelas atualizadas e organize caronas na comunidade.',
        para: ['interior'],
      },
      {
        tipo: 'paragrafo',
        texto:
          'Com renda de até um salário mínimo, investigue tarifas sociais e gratuidades do seu município. Isso alivia o custo mensal.',
        para: ['baixaRenda'],
      },
      {
        tipo: 'paragrafo',
        texto:
          'Em escala 6x1, o deslocamento reduz o pouco descanso disponível. Planejar a semana e levar comida de casa ajuda a compensar o tempo perdido.',
        para: ['escala6x1'],
      },
    ],
  },
  {
    slug: 'saude-e-trabalho',
    titulo: 'Quando a saúde atrapalha o trabalho: direitos e apoio',
    resumo:
      'O que fazer quando um problema de saúde impede trabalhar e onde encontrar atendimento gratuito.',
    eixo: 'Direitos e proteção',
    topicos: ['saude-e-trabalho'],
    tempoLeituraMinutos: 5,
    revisadoEm: '2026-12-11',
    fontes: [fonteDemo('saude-exemplo')],
    blocos: [
      {
        tipo: 'paragrafo',
        texto:
          'Conteúdo fictício de demonstração. Quando a saúde impede o trabalho, o primeiro passo é entender seus direitos e buscar atendimento gratuito no SUS. Cuidar de si também é cuidar da renda.',
      },
      {
        tipo: 'facaAgora',
        titulo: 'Organize os próximos passos (exemplo)',
        itens: [
          'Procure a unidade de saúde e peça documentos e encaminhamentos.',
          'Comunique a empresa por escrito e guarde comprovantes.',
          'Informe-se sobre afastamento e benefícios por incapacidade.',
        ],
      },
      {
        tipo: 'atencao',
        titulo: 'Não esconda o problema',
        texto:
          'Se um problema de saúde está atrapalhando ou impedindo o trabalho, avise a empresa e procure apoio de saúde. Esconder pode agravar a doença e dificultar seus direitos.',
        para: ['saudeAfastaTrabalho'],
      },
      {
        tipo: 'paragrafo',
        texto:
          'Trabalhando sem carteira, procure apoio no SUS e no CRAS. Existem orientações e serviços mesmo para quem não tem vínculo formal.',
        para: ['trabalhoInformal'],
      },
      {
        tipo: 'paragrafo',
        texto:
          'Com o mês apertado, uma doença na família pode agravar as contas. Peça ajuda antes que as dívidas cresçam e procure orientação gratuita.',
        para: ['rendaApertada'],
      },
    ],
  },
  {
    slug: 'seus-direitos-basicos',
    titulo: 'Seus direitos básicos, explicados sem juridiquês',
    resumo:
      'O que checar antes de assinar, pedir ou negar algo, com uma linguagem que cabe no dia a dia.',
    eixo: 'Direitos e proteção',
    topicos: ['direitos-basicos'],
    tempoLeituraMinutos: 5,
    revisadoEm: '2026-12-08',
    fontes: [fonteDemo('direitos-exemplo')],
    blocos: [
      {
        tipo: 'paragrafo',
        texto:
          'Conteúdo fictício de demonstração. Um direito básico é uma regra que protege você em uma situação concreta: no trabalho, no consumo, na moradia ou no acesso a serviços públicos.',
      },
      {
        tipo: 'facaAgora',
        titulo: 'Antes de assinar (exemplo)',
        itens: [
          'Leia o contrato com calma e peça uma cópia.',
          'Confira valores, prazos e multas.',
          'Em caso de dúvida, peça orientação gratuita na Defensoria ou no Procon.',
        ],
      },
      {
        tipo: 'paragrafo',
        texto:
          'Mulheres têm direitos específicos no trabalho e na família, como licença-maternidade e proteção contra demissão em situações previstas. Conhecer essas regras ajuda a cobrar o que é seu.',
        para: ['mulher'],
      },
      {
        tipo: 'paragrafo',
        texto:
          'Homens também têm direito a licença-paternidade e a participar do cuidado dos filhos. Usar esses direitos fortalece a família.',
        para: ['homem'],
      },
      {
        tipo: 'paragrafo',
        texto:
          'Quem trabalha sem carteira tem direitos em várias situações do dia a dia, como troca de produto, cobranças abusivas e acesso a serviços públicos. Guardar comprovantes é sempre uma boa proteção.',
        para: ['trabalhoInformal'],
      },
      {
        tipo: 'paragrafo',
        texto:
          'Sem trabalho no momento, procure o posto de atendimento de emprego e os programas municipais. Você tem direito à orientação e a não ser discriminado(a).',
        para: ['desempregado'],
      },
      {
        tipo: 'paragrafo',
        texto:
          'No interior, a Defensoria Pública e o Procon podem atender por telefone ou em dias específicos na cidade. Confira os canais disponíveis na sua região.',
        para: ['interior'],
      },
      {
        tipo: 'paragrafo',
        texto:
          'Quem mora de aluguel tem direitos sobre depósito, reajuste e aviso prévio. Leia o contrato e guarde recibos de pagamento.',
        para: ['moraDeAluguel'],
      },
      {
        tipo: 'saibaMais',
        titulo: 'Onde procurar ajuda',
        texto:
          'Em um capítulo real, este bloco traria canais oficiais e data de revisão. Aqui ele existe apenas para testar o componente.',
      },
    ],
  },
  {
    slug: 'sair-do-aluguel',
    titulo: 'Moradia: sair do aluguel e planejar o seu lugar',
    resumo:
      'Caminhos para sair do aluguel, cuidar do financiamento e transformar o sonho da casa em plano.',
    eixo: 'Família, moradia e mobilidade',
    topicos: ['moradia', 'realizar-sonho'],
    tempoLeituraMinutos: 5,
    revisadoEm: '2026-12-09',
    fontes: [fonteDemo('moradia-exemplo')],
    blocos: [
      {
        tipo: 'paragrafo',
        texto:
          'Conteúdo fictício de demonstração. Morar de aluguel tem custos e vantagens. Planejar a casa própria exige olhar renda, dívidas e o valor que cabe na parcela sem comprometer o essencial.',
      },
      {
        tipo: 'facaAgora',
        titulo: 'Simule antes de decidir (exemplo)',
        itens: [
          'Some o aluguel atual e as contas da casa.',
          'Simule uma parcela que não passe de um terço da renda.',
          'Conheça os programas públicos de habitação da sua região.',
        ],
      },
      {
        tipo: 'paragrafo',
        texto:
          'Quem mora de aluguel deve checar reajuste, depósito e multa de saída antes de renovar. Conhecer o contrato evita surpresas.',
        para: ['moraDeAluguel'],
      },
      {
        tipo: 'paragrafo',
        texto:
          'Financiamento não é aluguel: qualquer atraso pode trazer juros. Mantenha o seguro e a documentação em ordem e veja se cabe uma reserva.',
        para: ['financiaCasa'],
      },
      {
        tipo: 'paragrafo',
        texto:
          'Sem moradia fixa, procure primeiro o CRAS e os programas de aluguel social ou acolhimento da sua cidade. Estabilidade vem antes da casa própria.',
        para: ['semMoradiaFixa'],
      },
      {
        tipo: 'paragrafo',
        texto:
          'Com o sonho da casa própria, transforme o objetivo em passos: limpar dívidas, montar reserva e simular o financiamento. Assim o sonho fica mais perto.',
        para: ['sonhoCasa'],
      },
      {
        tipo: 'paragrafo',
        texto:
          'Com o mês equilibrado, guardar um valor fixo por mês é o que constrói a entrada da casa própria ao longo do tempo.',
        para: ['rendaEquilibrada'],
      },
    ],
  },
]

export const CAPITULOS_DEMO: CapituloPublico[] = CAPITULOS_DEMO_BRUTOS.map((capitulo, indice) => ({
  ...capitulo,
  id: indice + 1,
  autor: 'Lidriel',
}))

export const RESUMOS_CAPITULOS_DEMO: CapituloResumo[] = CAPITULOS_DEMO.map((capitulo) => ({
  id: capitulo.id,
  slug: capitulo.slug,
  titulo: capitulo.titulo,
  resumo: capitulo.resumo,
  eixo: capitulo.eixo,
  topicos: capitulo.topicos,
  tempoLeituraMinutos: capitulo.tempoLeituraMinutos,
  revisadoEm: capitulo.revisadoEm,
}))
