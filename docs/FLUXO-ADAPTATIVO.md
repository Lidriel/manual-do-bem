# Fluxo adaptativo — do perfil do leitor às páginas e aos trechos

Este documento é o **mapa-fluxograma** da jornada adaptativa do Manual do BEM. Ele liga três coisas que antes estavam separadas:

1. as **necessidades** do brasileiro (os 24 itens do catálogo de conteúdo + socorro + o horizonte de crescimento);
2. as **variáveis do perfil** coletadas pelo Raio-X, com consentimento e somente no aparelho;
3. as **páginas e os trechos** que cada leitor vê, na ordem certa para o momento dele.

É a fonte de verdade para gerar telas, regras de recomendação e blocos condicionais. A implementação de referência está em `src/lib/raio-x/`, `src/lib/progresso/`, `src/components/raio-x/FluxoRaioX.tsx`, `src/components/jornada/` e nas rotas públicas da jornada em `src/app/(frontend)/(jornada)/`, que desde a Fase 4 leem o CMS (`Artigos`, `Ajuda`, `Sobre`, `Duvidas`) via `src/lib/conteudo/queries.ts`.

## 1. Contexto e relação com os outros documentos

| Documento                               | O que responde                                                                                                         | Onde não manda                      |
| --------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| `README.md` (§ Documentação de produto) | visão de produto, motor de adaptação (o Raio-X), tom e públicos                                                        | não detalha regras nem telas        |
| `docs/FLUXO-ADAPTATIVO.md` (este)       | **necessidade → perfil → regra → página/trecho**                                                                       | não define tokens nem layout visual |
| `docs/DIRECAO-VISUAL.md`                | direção visual (monocromo claro), barra lateral, mapa das 8 telas + 3 de apoio, inventário do MVP e verificação visual | não define regras do motor          |
| `docs/ROADMAP.md`                       | em que fase cada peça entra (Fases 3, 4, 5…)                                                                           | não define o fluxo                  |
| `.claude/skills/raio-x/SKILL.md`        | como mexer em perguntas, perfil, motor, armazenamento e testes                                                         | não substitui este mapa             |
| `src/lib/raio-x/topicos.ts`             | **única fonte** dos slugs canônicos, eixos e horizontes                                                                | não contém regras                   |

> **Atenção:** a seção "Variáveis de ambiente" do `README.md` é configuração do servidor (chaves como `DATABASE_URL`, `REVALIDATE_SECRET`). As "variáveis do perfil" deste documento vêm da seção "Documentação de produto" → "Motor de Adaptação de Conteúdo (o Raio-X)". São coisas diferentes.

**Status atual (Fases 3–4):** todo o fluxo deste documento está implementado nas rotas públicas da raiz — `/` (redirector no cliente para `/bem-vindo` ou `/manual`), `/bem-vindo`, `/manual`, `/artigos`, `/artigos/[id]`, `/raio-x`, `/progresso`, `/ajuda`, `/privacidade`, `/sobre`, `/duvidas` e `/configuracoes` — com o perfil apenas no aparelho. O conteúdo vem do CMS (`Artigos` com ID numérico público e 18 artigos semeados, além dos globais `Ajuda`, `Sobre` e `Duvidas`), com cache/TTL e revalidação pelos eventos `artigos`, `ajuda`, `sobre` e `duvidas`. Redirecionamentos legados: `/meu-manual` → `/manual`, `/emergencia` → `/ajuda`, `/capitulos/[slug]` → `/artigos/{id}` (pelo slug interno) ou 404. O laboratório virou a view `/admin/laboratorio`, restrita a admin em qualquer ambiente (sem login → `/admin/login`; editor → 404); `/laboratorio` só redireciona. Os dados fictícios de `src/conteudo-demo/` ficaram restritos à vitrine (`LaboratorioAdmin.tsx`) e à origem do seed `scripts/semear-conteudo.ts`.

## 2. Princípios do fluxo

1. **Emergência tem prioridade absoluta.** Qualquer sinal de risco (fome, moradia, saúde, violência) coloca o alerta e o capítulo de socorro no topo, independente das demais respostas, e a página de emergência fica sempre a um toque.
2. **Sobrevivência e direitos antes de poupança e investimento.** A ordem das regras segue os horizontes 1 → 5; só depois de estabilizar aparecem reserva e crescimento.
3. **Só entra pergunta que muda algo.** Toda pergunta do Raio-X ativa pelo menos uma condição ou recomendação (há teste automatizado garantindo isso).
4. **Sempre mostrar o motivo.** Todo capítulo recomendado aparece com "Por que aparece para você" (texto vindo da regra), nunca uma ordem sem explicação.
5. **Fallback generoso.** Perfil vazio, todas as perguntas puladas ou nenhum tópico com capítulo publicado → trilha geral (`orcamento`, `direitos-basicos`, `fundo-de-emergencia`). Tópico sem capítulo publicado não gera indicação; slug desconhecido no catálogo é ignorado.
6. **Sem julgamento moral.** Textos e motivos acolhem, não culpam: "cuidar disso libera dinheiro e saúde", não "você gasta mal".
7. **Dados só no aparelho.** Respostas e progresso ficam em `localStorage` versionado (`manual-do-bem:estado`, versão 1) somente após consentimento explícito; "Continuar sem salvar" mantém tudo em memória na sessão. O perfil nunca vai para URL, rede, logs ou analytics.
8. **Conteúdo completo vem do servidor; filtragem é no cliente.** O capítulo chega com blocos gerais e blocos condicionais; o navegador aplica o filtro puro com o perfil local.
9. **Conteúdo educativo.** O site nunca promete enriquecimento e deixa claro que não substitui CRAS, Defensoria, Procon, saúde ou emergência.

## 3. Fluxogramas

### 3.1 Fluxo mestre (páginas)

```mermaid
flowchart TD
  INICIO["Chegada: /"] --> TEM{"Existe perfil neste aparelho?"}
  TEM -- "não" --> CASA["Início: convite ao Raio-X, manual completo e emergência"]
  TEM -- "sim" --> PLANO["Meu manual: prioridades ordenadas com motivo"]
  CASA --> RAIOX0["Raio-X: introdução"]
  RAIOX0 --> CONS["Consentimento: salvar neste aparelho ou continuar sem salvar"]
  CONS --> PERG["Perguntas em 3 etapas: Agora, Sua situação, Armadilhas e rumo"]
  PERG --> MOTOR["recomendar(perfil, catálogo) no navegador"]
  MOTOR --> EMERG{"Algum sinal de emergência?"}
  EMERG -- "sim" --> ALERTA["Alerta de emergência + capítulo de socorro no topo"]
  EMERG -- "não" --> PRIOR["Prioridades na ordem das regras, com motivo"]
  ALERTA --> RESULT["Resultado do Raio-X"]
  PRIOR --> RESULT
  RESULT --> PLANO
  PLANO --> CAP["Capítulo adaptado ao perfil"]
  CASA --> MANUAL["Manual completo por eixo"]
  MANUAL --> CAP
  CAP --> LIDO["Marcar como lido"]
  LIDO --> PROG["Progresso: lidos e continuar lendo"]
  PROG --> PLANO
  CASA --> EMERGENCIA["Emergência: canais e primeiros passos"]
  PLANO --> EMERGENCIA
  PLANO --> PRIV["Privacidade: o que fica, o que nunca sai, apagar dados"]
```

### 3.2 Fluxo de dados (privacidade)

```mermaid
flowchart LR
  subgraph APARELHO["Aparelho do leitor (navegador)"]
    LS[("localStorage versionado (com consentimento) ou memória da sessão")]
    PERFIL["Perfil normalizado"]
    MOTOR["recomendar() puro"]
    FILTRO["filtrarBlocosPorPerfil()"]
    UI["Telas da jornada"]
  end
  subgraph SERVIDOR["Servidor (não recebe perfil)"]
    CAT["Catálogo público de artigos publicados (CMS: Artigos, cache + TTL)"]
    BLOCO["Artigos com blocos gerais + blocos com para[]"]
  end
  LS --> PERFIL
  PERFIL --> MOTOR
  CAT --> MOTOR
  MOTOR --> UI
  CAT --> UI
  BLOCO --> FILTRO
  PERFIL --> FILTRO
  FILTRO --> UI
```

O catálogo e o conteúdo dos capítulos são os mesmos para todo mundo; o que muda por leitor é calculado no próprio aparelho. Nenhuma resposta do Raio-X entra em URL, query string, cookie, requisição, log ou banco.

### 3.3 Adaptação do capítulo (trechos condicionais)

```mermaid
flowchart TD
  CAP["Capítulo recebido completo do servidor"] --> TEMPARA{"O bloco tem para[]?"}
  TEMPARA -- "não" --> GERAL["Bloco geral: aparece sempre"]
  TEMPARA -- "sim" --> TEMPERFIL{"Há perfil neste aparelho?"}
  TEMPERFIL -- "não" --> SO_GERAL["Bloco oculto + convite ao Raio-X"]
  TEMPERFIL -- "sim" --> ATIVA{"Alguma condição de para[] está ativa?"}
  ATIVA -- "sim" --> MOSTRA["Mostra o bloco com o selo Para você"]
  ATIVA -- "não" --> OCULTO["Bloco oculto"]
```

## 4. Variáveis do perfil e perguntas do Raio-X

O Raio-X tem **21 perguntas** (17 sempre visíveis + 4 condicionais), todas opcionais e distribuídas em três etapas. A pergunta condicional só aparece quando a resposta anterior a torna relevante; respostas que deixam de fazer sentido são limpas automaticamente (`limparRespostasInativas`).

Cada resposta é validada contra `VALORES_POR_CAMPO` (`src/lib/raio-x/perfil.ts`). Campos com valor desconhecido são descartados na normalização — o armazenamento corrompido ou editado à mão nunca quebra a tela.

### 4.1 Etapa 1 — Agora

| Campo (`id`)       | Pergunta                                                 | Opções                                                                                                                                                                           | O que muda                                                                                                                                                      |
| ------------------ | -------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `emergencia`       | Neste momento, alguma destas situações está acontecendo? | Falta comida (`risco-alimentar`), risco de perder a moradia (`risco-moradia`), cuidado de saúde agora (`risco-saude`), risco ou violência (`risco-pessoal`), nenhuma (`nenhuma`) | Qualquer valor diferente de `nenhuma` ativa a condição `emergencia` → alerta + capítulo de socorro em primeiro lugar (R0) e trechos de emergência nos capítulos |
| `apertoFinanceiro` | Como está o seu mês hoje?                                | Não fecha (`falta-muito`), fecha com aperto (`fecha-com-aperto`), empata (`empata`), sobra um pouco (`sobra-pouco`)                                                              | `rendaApertada` (R1 e trechos) ou `rendaEquilibrada` (R6 e trechos)                                                                                             |
| `rendaFaixa`       | Quanto entra na sua casa por mês, mais ou menos?         | Até 1 salário mínimo (`ate-um-minimo`), 1 a 2 (`um-a-dois`), 2 a 4 (`dois-a-quatro`), mais de 4 (`acima-de-quatro`)                                                              | `baixaRenda` → benefícios, orçamento e cortes (R1) e trechos para renda baixa                                                                                   |

### 4.2 Etapa 2 — Sua situação

| Campo (`id`)                                              | Pergunta                                                                      | Opções                                                                                     | O que muda                                                                                                                |
| --------------------------------------------------------- | ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------- |
| `moradia`                                                 | Onde você mora hoje?                                                          | Aluguel, casa financiada, casa própria quitada, casa cedida, sem moradia fixa              | `moraDeAluguel`, `financiaCasa`, `semMoradiaFixa` → regra de moradia (R7) e trechos                                       |
| `moraCom`                                                 | Você mora com quem?                                                           | Sozinho(a), com parceiro(a), com família, com outras pessoas                               | `moraSozinho`, `moraComFamilia` → trechos condicionais (ex.: despesa fixa sozinho)                                        |
| `filhos`                                                  | Você tem filhos?                                                              | Não tenho, 1 filho, 2 filhos ou mais                                                       | `temFilhos`; destrava as perguntas condicionais abaixo; trechos de família                                                |
| `filhoPequeno` (condicional: tem filhos)                  | Algum filho é pequeno e depende de creche ou escola?                          | Sim / Não                                                                                  | `filhoPequeno` → regra de creche e rede de apoio (R5) e trechos                                                           |
| `redeApoio` (condicional: tem filhos)                     | Você tem com quem deixar os filhos quando precisa trabalhar ou resolver algo? | Sim, às vezes, não tenho                                                                   | `semRedeApoio`, `redeApoioParcial` → regra de creche (R5) e trechos                                                       |
| `sustentaOutros`                                          | Além de você, outras pessoas dependem da sua renda?                           | Sim / Não                                                                                  | `sustentaOutros` → regra de imposto familiar (R5) e trechos                                                               |
| `situacaoTrabalho`                                        | Como você trabalha hoje?                                                      | Com carteira, sem carteira (informal), vivo de bicos, sem trabalho, aposentado ou afastado | `trabalhaComCarteira`, `trabalhoInformal`, `fazBicos`, `desempregado` → regras de renda e trabalho (R1, R4, R6) e trechos |
| `escalaTrabalho` (condicional: formal, informal ou bicos) | Que escala você cumpre?                                                       | 6x1 ou escala pesada, outra escala ou horário                                              | `escala6x1` → regra R7 e trechos                                                                                          |
| `deslocamento` (condicional: formal, informal ou bicos)   | Quanto tempo você gasta indo e voltando do trabalho?                          | Até 1 h, de 1 a 2 h, mais de 2 h                                                           | `longoDeslocamento` → regra R7 e trechos                                                                                  |
| `regiao`                                                  | Onde você mora?                                                               | Capital, região metropolitana, interior                                                    | `interior` → trechos condicionais (benefícios, trabalho, transporte)                                                      |
| `genero`                                                  | Como você se identifica?                                                      | Mulher, homem, outro, prefiro não informar                                                 | `mulher`, `homem` → trechos de direitos específicos (licença-maternidade/paternidade)                                     |

### 4.3 Etapa 3 — Armadilhas e rumo

| Campo (`id`)    | Pergunta                                                   | Opções                                                                      | O que muda                                                                                          |
| --------------- | ---------------------------------------------------------- | --------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| `habitos`       | Algum destes gastos costuma sugar o seu dinheiro?          | Cigarro, bebida alcoólica, apostas e bets (múltipla escolha)                | `fuma`, `bebe`, `usaBets`, `temHabitoQueSuga` → regra R2 (`vicios-e-bets`) e trechos                |
| `dividas`       | Você tem dívidas hoje?                                     | Nenhuma, que consigo pagar, atrasadas, que não sei como pagar               | `temDividas`, `dividasAtrasadas` → R3 (`renegociar-dividas`), bloqueia R6 quando atrasadas, trechos |
| `nomeSujo`      | Você está com o nome sujo (CPF negativado)?                | Não, sim, não sei                                                           | `negativado`, `talvezNegativado` → R3 (`nome-sujo`) e trechos                                       |
| `dividaAgiota`  | Você deve para agiota ou para alguém que cobra com ameaça? | Sim / Não                                                                   | `dividaAgiota` → R2 (`dividas-com-agiota`), bloqueia R6, trechos                                    |
| `jaCaiuEmGolpe` | Você já caiu ou quase caiu em um golpe financeiro?         | Não, sim, não sei dizer                                                     | `sofreuGolpe` → R2 (`golpes-financeiros`) e trechos                                                 |
| `problemaSaude` | Algum problema de saúde atrapalha o seu trabalho?          | Não; tenho acompanhamento; atrapalha trabalhar; afastado por saúde          | `saudeAfastaTrabalho` → R7 (`saude-e-trabalho`) e trechos                                           |
| `sonho`         | Qual é o seu maior sonho hoje?                             | Casa própria, negócio próprio, estudar, estabilidade e tranquilidade, outro | `sonhoCasa`, `sonhoNegocio`, `sonhoEstudo`, `sonhoEstabilidade` → regras R8 (horizonte 5) e trechos |

### 4.4 Condições derivadas (`CondicaoPerfil`)

As condições são a linguagem comum entre o motor e os blocos condicionais dos capítulos. Elas são **derivadas** das respostas por `condicoesDoPerfil` — nenhum bloco ou regra lê respostas cruas. O catálogo tem 38 condições em `CONDICOES` (`src/lib/raio-x/perfil.ts`), sempre devolvidas na ordem canônica.

| Condição              | Rótulo                                 | Derivada de                                               |
| --------------------- | -------------------------------------- | --------------------------------------------------------- |
| `emergencia`          | Sinal de emergência                    | `emergencia` ≠ `nenhuma`                                  |
| `rendaApertada`       | O mês está apertado                    | `apertoFinanceiro` = `falta-muito` ou `fecha-com-aperto`  |
| `rendaEquilibrada`    | O mês está equilibrado                 | `apertoFinanceiro` = `empata` ou `sobra-pouco`            |
| `baixaRenda`          | Renda de até um salário mínimo         | `rendaFaixa` = `ate-um-minimo`                            |
| `moraDeAluguel`       | Mora de aluguel                        | `moradia` = `aluguel`                                     |
| `financiaCasa`        | Paga financiamento da casa             | `moradia` = `financiamento`                               |
| `semMoradiaFixa`      | Sem moradia fixa                       | `moradia` = `sem-moradia-fixa`                            |
| `moraSozinho`         | Mora sozinho(a)                        | `moraCom` = `sozinho`                                     |
| `moraComFamilia`      | Mora com a família                     | `moraCom` = `familia`                                     |
| `temFilhos`           | Tem filhos                             | `filhos` = `um` ou `dois-ou-mais`                         |
| `filhoPequeno`        | Tem filho pequeno                      | `temFilhos` e `filhoPequeno` = `sim`                      |
| `semRedeApoio`        | Não tem com quem deixar os filhos      | `temFilhos` e `redeApoio` = `nao`                         |
| `redeApoioParcial`    | Rede de apoio instável                 | `temFilhos` e `redeApoio` = `as-vezes`                    |
| `sustentaOutros`      | Sustenta outras pessoas                | `sustentaOutros` = `sim`                                  |
| `desempregado`        | Está sem trabalho                      | `situacaoTrabalho` = `desempregado`                       |
| `trabalhoInformal`    | Trabalha sem carteira                  | `situacaoTrabalho` = `informal`                           |
| `fazBicos`            | Vive de bicos                          | `situacaoTrabalho` = `bicos`                              |
| `trabalhaComCarteira` | Trabalha com carteira assinada         | `situacaoTrabalho` = `formal`                             |
| `escala6x1`           | Trabalha em escala 6x1 ou pesada       | `escalaTrabalho` = `6x1`                                  |
| `longoDeslocamento`   | Gasta mais de 2h no deslocamento       | `deslocamento` = `longo`                                  |
| `interior`            | Mora no interior                       | `regiao` = `interior`                                     |
| `mulher`              | É mulher                               | `genero` = `mulher`                                       |
| `homem`               | É homem                                | `genero` = `homem`                                        |
| `fuma`                | Fuma                                   | `habitos` inclui `cigarro`                                |
| `bebe`                | Consome bebida alcoólica               | `habitos` inclui `alcool`                                 |
| `usaBets`             | Aposta em bets                         | `habitos` inclui `bets`                                   |
| `temHabitoQueSuga`    | Tem gasto que suga dinheiro            | `habitos` tem ao menos um item                            |
| `temDividas`          | Tem dívidas                            | `dividas` = `gerenciaveis`, `atrasadas` ou `sem-controle` |
| `dividasAtrasadas`    | Tem dívidas atrasadas                  | `dividas` = `atrasadas` ou `sem-controle`                 |
| `negativado`          | Está com nome sujo                     | `nomeSujo` = `sim`                                        |
| `talvezNegativado`    | Não sabe se está negativado            | `nomeSujo` = `nao-sei`                                    |
| `dividaAgiota`        | Deve para agiota                       | `dividaAgiota` = `sim`                                    |
| `sofreuGolpe`         | Já caiu ou quase caiu em golpe         | `jaCaiuEmGolpe` = `sim` ou `nao-sei`                      |
| `saudeAfastaTrabalho` | Problema de saúde atrapalha o trabalho | `problemaSaude` = `atrapalha-trabalho` ou `afastado`      |
| `sonhoCasa`           | Sonha com a casa própria               | `sonho` = `casa-propria`                                  |
| `sonhoNegocio`        | Sonha com negócio próprio              | `sonho` = `negocio-proprio`                               |
| `sonhoEstudo`         | Quer estudar                           | `sonho` = `estudar`                                       |
| `sonhoEstabilidade`   | Busca estabilidade                     | `sonho` = `estabilidade`                                  |

**Como as variáveis do README viram perguntas:** os grupos de "Motor de Adaptação de Conteúdo (o Raio-X)" do `README.md` estão cobertos assim — identidade e regionalismo (`regiao`, `genero`); emergência absoluta (`emergencia`); passivo e custo de vida (`apertoFinanceiro`, `rendaFaixa`, `dividas`, `nomeSujo`, `dividaAgiota`, `jaCaiuEmGolpe`); estrutura familiar e rede de apoio (`moradia`, `moraCom`, `filhos`, `filhoPequeno`, `redeApoio`, `sustentaOutros`); capacidade de produção e tempo (`situacaoTrabalho`, `escalaTrabalho`, `deslocamento`, `problemaSaude`); hábitos e armadilhas (`habitos`, `jaCaiuEmGolpe`); propósito (`sonho`).

## 5. Catálogo de necessidades e tópicos canônicos

### 5.1 Eixos e horizontes

**Eixos (7):** Sobrevivência; Direitos e proteção; Dívidas e crédito; Trabalho e renda; Família, moradia e mobilidade; Armadilhas e hábitos; Crescimento e propósito.

**Horizontes:** 1 Resolução rápida · 2 Curto prazo · 3 Médio prazo · 4 Longo prazo e complexo · **5 Crescimento e acúmulo (pós-MVP)**.

Os 24 itens de `conteudo.txt` aparecem como **N02–N25**; **N01** é o socorro transversal; **N26–N28** são o horizonte 5, ligado ao propósito do leitor e marcados `posMvp: true`. Os slugs abaixo são os únicos válidos (`TOPICOS` em `src/lib/raio-x/topicos.ts`).

| Nº  | Horizonte       | Necessidade (conteudo.txt)                                | Tópico canônico           | Eixo                          | Gatilhos (regra / condição)                                                         | Capítulo fictício (demonstração) |
| --- | --------------- | --------------------------------------------------------- | ------------------------- | ----------------------------- | ----------------------------------------------------------------------------------- | -------------------------------- |
| N01 | 1 (transversal) | Socorro e ajuda imediata                                  | `socorro`                 | Sobrevivência                 | R0 · `emergencia`                                                                   | `socorro-emergencia`             |
| N02 | 1               | Acessar benefícios e tarifas sociais (água/luz)           | `beneficios-e-tarifas`    | Sobrevivência                 | R1 · `rendaApertada`, `baixaRenda`                                                  | `beneficios-e-tarifas`           |
| N03 | 1               | Fazer um currículo atrativo                               | `curriculo`               | Trabalho e renda              | R4 · `desempregado`                                                                 | `curriculo-e-emprego`            |
| N04 | 1               | Descobrir direitos básicos (trabalhista e consumidor)     | `direitos-basicos`        | Direitos e proteção           | trilha geral                                                                        | `seus-direitos-basicos`          |
| N05 | 1               | Calcular o preço correto para vender produtos/comida      | `precificacao`            | Trabalho e renda              | R4 · `fazBicos`, `trabalhoInformal`                                                 | `renda-extra-e-bicos`            |
| N06 | 1               | Abrir um MEI                                              | `mei`                     | Trabalho e renda              | R4 · `trabalhoInformal`, `fazBicos`                                                 | `renda-extra-e-bicos`            |
| N07 | 1               | Anotar e descobrir para onde o dinheiro vai               | `orcamento`               | Sobrevivência                 | R1 · `rendaApertada`, `baixaRenda`, `desempregado`; trilha geral                    | `quando-o-mes-nao-fecha`         |
| N08 | 1               | Cortar assinaturas e taxas bancárias inúteis              | `cortar-assinaturas`      | Sobrevivência                 | R1 · `rendaApertada`, `baixaRenda`                                                  | `quando-o-mes-nao-fecha`         |
| N09 | 2               | Renda extra urgente / bicos                               | `renda-extra`             | Sobrevivência                 | R1 · `rendaApertada`, `desempregado`, `fazBicos`, `trabalhoInformal`                | `renda-extra-e-bicos`            |
| N10 | 2               | Renegociar dívidas bancárias pequenas                     | `renegociar-dividas`      | Dívidas e crédito             | R3 · `temDividas`                                                                   | `renegociar-dividas`             |
| N11 | 2               | Identificar e fugir de golpes financeiros                 | `golpes-financeiros`      | Armadilhas e hábitos          | R2 · `sofreuGolpe`                                                                  | `golpes-financeiros`             |
| N12 | 2               | Estudar cursos rápidos pela internet                      | `cursos-rapidos`          | Trabalho e renda              | R4 · `desempregado`                                                                 | `curriculo-e-emprego`            |
| N13 | 2               | Arrumar emprego básico                                    | `emprego-basico`          | Trabalho e renda              | R4 · `desempregado`                                                                 | `curriculo-e-emprego`            |
| N14 | 3               | Guardar dinheiro / primeiro fundo de emergência           | `fundo-de-emergencia`     | Crescimento e propósito       | R6 · `rendaEquilibrada` (sem dívidas atrasadas, agiota ou desemprego); trilha geral | `fundo-de-emergencia`            |
| N15 | 3               | Limpar o nome sujo (CPF negativado)                       | `nome-sujo`               | Dívidas e crédito             | R3 · `negativado`, `talvezNegativado`                                               | `nome-sujo`                      |
| N16 | 3               | Cortar vícios que sugam dinheiro (cigarro, álcool, bets)  | `vicios-e-bets`           | Armadilhas e hábitos          | R2 · `usaBets`, `temHabitoQueSuga`                                                  | `vicios-e-bets`                  |
| N17 | 3               | Comprar ferramentas de trabalho                           | `ferramentas-de-trabalho` | Trabalho e renda              | R4 · `fazBicos`, `trabalhoInformal`                                                 | `trabalho-e-carreira`            |
| N18 | 3               | Trocar de emprego para ganhar melhor                      | `trocar-de-emprego`       | Trabalho e renda              | R4 · `rendaApertada` + (`trabalhaComCarteira`, `trabalhoInformal` ou `fazBicos`)    | `trabalho-e-carreira`            |
| N19 | 4               | Sair de escalas de subemprego (6x1)                       | `escala-6x1`              | Trabalho e renda              | R7 · `escala6x1`                                                                    | `trabalho-e-carreira`            |
| N20 | 4               | Lidar com dívidas perigosas (agiotas)                     | `dividas-com-agiota`      | Dívidas e crédito             | R2 · `dividaAgiota`                                                                 | `dividas-com-agiota`             |
| N21 | 4               | Sustentar outros membros da família (imposto familiar)    | `imposto-familiar`        | Família, moradia e mobilidade | R5 · `sustentaOutros`                                                               | `imposto-familiar`               |
| N22 | 4               | Falta de com quem deixar os filhos (creche/rede de apoio) | `creche-e-rede-de-apoio`  | Família, moradia e mobilidade | R5 · `temFilhos` + (`filhoPequeno`, `semRedeApoio` ou `redeApoioParcial`)           | `creche-e-rede-de-apoio`         |
| N23 | 4               | Diminuir horas perdidas no transporte público             | `transporte`              | Família, moradia e mobilidade | R7 · `longoDeslocamento`                                                            | `transporte-e-trabalho`          |
| N24 | 4               | Problemas de saúde que impedem o trabalho (fila do SUS)   | `saude-e-trabalho`        | Direitos e proteção           | R7 · `saudeAfastaTrabalho`                                                          | `saude-e-trabalho`               |
| N25 | 4               | Sair do aluguel / comprar casa própria                    | `moradia`                 | Família, moradia e mobilidade | R7 · `moraDeAluguel`, `financiaCasa`, `semMoradiaFixa`                              | `sair-do-aluguel`                |
| N26 | 5 (pós-MVP)     | Reserva maior e poupança                                  | `reserva-maior`           | Crescimento e propósito       | R8 · `sonhoEstabilidade` ou `sonho` = `outro`                                       | `fundo-de-emergencia`            |
| N27 | 5 (pós-MVP)     | Carreira e negócio próprio                                | `carreira-e-negocio`      | Crescimento e propósito       | R8 · `sonhoNegocio`, `sonhoEstudo`                                                  | `trabalho-e-carreira`            |
| N28 | 5 (pós-MVP)     | Planejar e realizar um sonho                              | `realizar-sonho`          | Crescimento e propósito       | R8 · `sonhoCasa`                                                                    | `sair-do-aluguel`                |

> O catálogo fictício de demonstração tem 18 capítulos cobrindo os 28 tópicos; cada capítulo pode cobrir mais de um tópico (por isso "quando o mês não fecha" cobre `orcamento` e `cortar-assinaturas`). Um capítulo real no CMS seguirá a mesma ideia via `topicos` e `eixo`.

## 6. Motor de recomendação

### 6.1 Contrato de `recomendar(perfil, catalogo)`

Função pura em `src/lib/raio-x/motor.ts`, executada no navegador:

```ts
type Recomendacao = {
  alertas: Alerta[] // hoje só tipo 'emergencia', ligado a socorro
  prioridades: ItemRecomendado[] // capítulos na ordem das regras
  trilha: ItemRecomendado[] // fallback geral
  motivos: Record<string, string> // motivo por slug de tópico
}

type ItemRecomendado = {
  regraId: string
  topico: TopicoSlug
  capitulo: CapituloResumo
  motivo: string
  horizonte: Horizonte
}
```

Regras de comportamento:

- **Ordem:** as regras são avaliadas na ordem fixa `R0 → R8`; a primeira regra que indica um tópico define a posição e o motivo.
- **Sem repetição:** tópico repetido aparece uma vez. Dois tópicos que apontam para o **mesmo capítulo** (ex.: `orcamento` e `cortar-assinaturas`) geram **um cartão só**, com os motivos complementares unidos.
- **Catálogo manda:** cada tópico é mapeado para o **primeiro capítulo publicado** que o cobre (`mapearTopicos`). Tópico sem capítulo publicado não gera indicação; slug desconhecido no catálogo é ignorado.
- **Fallback:** a trilha geral é sempre calculada (`orcamento` → `direitos-basicos` → `fundo-de-emergencia`), limitada ao que existe no catálogo. A interface usa a trilha quando não há prioridades (perfil vazio ou nenhuma regra aplicável).
- **Determinístico e sem mutação:** mesma entrada → mesma saída; o perfil e o catálogo não são alterados.
- **Emergência:** `R0` além de indicar `socorro` como prioridade nº 1, preenche `alertas` com título, texto e motivo. A interface sempre renderiza o alerta acima de tudo.

### 6.2 Regras na ordem de prioridade

| Ordem | Regra (`id`)            | Quando dispara                                                                      | Tópicos                   | Motivo (resumo)                                                                                         |
| ----- | ----------------------- | ----------------------------------------------------------------------------------- | ------------------------- | ------------------------------------------------------------------------------------------------------- |
| R0    | `R0-emergencia`         | condição `emergencia`                                                               | `socorro`                 | "Você sinalizou uma situação de risco agora. Antes de qualquer conta, veja onde buscar ajuda imediata." |
| R1    | `R1-beneficios`         | `rendaApertada` ou `baixaRenda`                                                     | `beneficios-e-tarifas`    | benefícios e tarifas aliviam as contas do mês                                                           |
| R1    | `R1-orcamento`          | `rendaApertada`, `baixaRenda` ou `desempregado`                                     | `orcamento`               | enxergar para onde o dinheiro vai antes de cortar                                                       |
| R1    | `R1-cortar-assinaturas` | `rendaApertada` ou `baixaRenda`                                                     | `cortar-assinaturas`      | pequenos gastos fixos são os mais fáceis de cortar                                                      |
| R1    | `R1-renda-extra`        | `rendaApertada`, `desempregado`, `fazBicos` ou `trabalhoInformal`                   | `renda-extra`             | uma renda extra, mesmo pequena, abre espaço no mês                                                      |
| R2    | `R2-divida-agiota`      | `dividaAgiota`                                                                      | `dividas-com-agiota`      | caminhos de proteção e apoio, com segurança                                                             |
| R2    | `R2-golpes`             | `sofreuGolpe`                                                                       | `golpes-financeiros`      | reconhecer os sinais evita perder dinheiro de novo                                                      |
| R2    | `R2-vicios-e-bets`      | `usaBets` ou `temHabitoQueSuga`                                                     | `vicios-e-bets`           | motivo muda se marcou bets ("apoio para sair dessa") ou cigarro/álcool ("libera dinheiro e saúde")      |
| R3    | `R3-renegociar`         | `temDividas`                                                                        | `renegociar-dividas`      | motivo muda para dívidas atrasadas/sem controle ou gerenciáveis                                         |
| R3    | `R3-nome-sujo`          | `negativado` ou `talvezNegativado`                                                  | `nome-sujo`               | motivo muda se tem nome sujo ou não sabe                                                                |
| R4    | `R4-curriculo`          | `desempregado`                                                                      | `curriculo`               | currículo simples e direto ajuda a bater nas portas certas                                              |
| R4    | `R4-emprego-basico`     | `desempregado`                                                                      | `emprego-basico`          | vagas básicas garantem renda mais rápido                                                                |
| R4    | `R4-cursos-rapidos`     | `desempregado`                                                                      | `cursos-rapidos`          | curso curto e gratuito aumenta as chances                                                               |
| R4    | `R4-mei`                | `trabalhoInformal` ou `fazBicos`                                                    | `mei`                     | abrir MEI pode trazer direitos e nota fiscal                                                            |
| R4    | `R4-precificacao`       | `fazBicos` ou `trabalhoInformal`                                                    | `precificacao`            | precificar certo evita trabalhar no prejuízo                                                            |
| R4    | `R4-ferramentas`        | `fazBicos` ou `trabalhoInformal`                                                    | `ferramentas-de-trabalho` | comprar ou consertar ferramentas sem dívidas caras                                                      |
| R4    | `R4-trocar-emprego`     | `rendaApertada` e (`trabalhaComCarteira`, `trabalhoInformal` ou `fazBicos`)         | `trocar-de-emprego`       | trocar de emprego pode melhorar a renda                                                                 |
| R5    | `R5-creche`             | `temFilhos` e (`filhoPequeno`, `semRedeApoio` ou `redeApoioParcial`)                | `creche-e-rede-de-apoio`  | motivo muda se não tem com quem deixar os filhos                                                        |
| R5    | `R5-imposto-familiar`   | `sustentaOutros`                                                                    | `imposto-familiar`        | organizar o apoio evita que tudo pese só em você                                                        |
| R6    | `R6-fundo-emergencia`   | `rendaEquilibrada` e **não** (`dividasAtrasadas`, `dividaAgiota` ou `desempregado`) | `fundo-de-emergencia`     | guardar um pouco todo mês cria reserva para imprevistos                                                 |
| R7    | `R7-escala-6x1`         | `escala6x1`                                                                         | `escala-6x1`              | conhecer direitos ajuda a planejar uma saída com segurança                                              |
| R7    | `R7-transporte`         | `longoDeslocamento`                                                                 | `transporte`              | mais de 2h de transporte custa dinheiro e descanso                                                      |
| R7    | `R7-saude`              | `saudeAfastaTrabalho`                                                               | `saude-e-trabalho`        | conhecer direitos protege a renda                                                                       |
| R7    | `R7-moradia`            | `moraDeAluguel`, `financiaCasa` ou `semMoradiaFixa`                                 | `moradia`                 | motivo muda conforme aluguel, financiamento ou sem moradia fixa                                         |
| R8    | `R8-sonho-casa`         | `sonhoCasa`                                                                         | `realizar-sonho`          | plano de sonho transforma o objetivo em passos possíveis (pós-MVP)                                      |
| R8    | `R8-sonho-carreira`     | `sonhoNegocio` ou `sonhoEstudo`                                                     | `carreira-e-negocio`      | planejar o próximo passo multiplica as chances (pós-MVP)                                                |
| R8    | `R8-sonho-estabilidade` | `sonhoEstabilidade` ou `sonho` = `outro`                                            | `reserva-maior`           | ampliar a reserva protege o que já conquistou (pós-MVP)                                                 |

Trilha geral (motivos fixos): `orcamento` ("Capítulo base para entender quanto entra e quanto sai na sua casa."), `direitos-basicos` ("Conhecer seus direitos é proteção em qualquer fase da vida."), `fundo-de-emergencia` ("Uma reserva pequena evita que um imprevisto vire dívida.").

### 6.3 Perfis-exemplo de ponta a ponta (com o catálogo fictício)

**A — Mãe solo no interior, filho pequeno, aluguel e dívida atrasada.** Respostas: emergência `risco-alimentar`, mês `falta-muito`, renda até 1 mínimo, aluguel, mora sozinha, 1 filho pequeno, sem rede de apoio, sustenta outros, trabalho informal, escala 6x1, deslocamento longo, interior, mulher, sem hábitos, dívidas atrasadas, nome sujo, sonho casa própria.

- 1 alerta de emergência (R0).
- Prioridades: `socorro` → `beneficios-e-tarifas` → `quando-o-mes-nao-fecha` (motivos de orçamento e cortes juntos) → `renda-extra-e-bicos` → `renegociar-dividas` → `nome-sujo` → `trabalho-e-carreira` → `creche-e-rede-de-apoio` → `imposto-familiar` → `transporte-e-trabalho` → `sair-do-aluguel`.
- Leitura de "Socorro": blocos gerais + trechos "Para você" de risco de moradia e falta de comida.

**B — Homem desempregado, com apostas e dívidas sem controle.** Respostas: sem emergência, mês `falta-muito`, renda 1 a 2, aluguel (com família), sem filhos, desempregado, metropolitana, homem, hábitos bets e cigarro, dívidas sem controle, nome sujo, sonho negócio próprio.

- Sem alerta.
- Prioridades: `beneficios-e-tarifas` → `quando-o-mes-nao-fecha` → `renda-extra-e-bicos` (R1) → `vicios-e-bets` (R2) → `renegociar-dividas` → `nome-sujo` (R3) → `curriculo-e-emprego` → `trabalho-e-carreira` (mei/precificação/ferramentas) → `sair-do-aluguel` (R7) → `trabalho-e-carreira` (sonho/negócio, R8). R6 não dispara porque há dívidas atrasadas e desemprego.
- Leitura de "Vícios e bets": trecho para quem aposta e trecho para quem fuma.

**C — Leitor sem dívidas que quer sair do aluguel.** Respostas: sem emergência, mês `empata`, renda 2 a 4, aluguel, com parceiro, sem filhos, carteira assinada, outra escala, deslocamento médio, capital, prefere não informar gênero, sem hábitos, sem dívidas, nome limpo, sonho casa própria.

- Sem alerta.
- Prioridades: `fundo-de-emergencia` (R6) → `sair-do-aluguel` (R7). Trilha geral disponível como base (`orcamento`, `direitos-basicos`, `fundo-de-emergencia`).
- Leitura de "Fundo de emergência" e "Sair do aluguel": trechos "Para você" de mês equilibrado e de sonho da casa própria.

**D — Só emergência (perfil esparso).** Resposta: emergência `risco-pessoal`, todo o resto pulado.

- 1 alerta; prioridade única `socorro`; trilha geral continua disponível para o restante do manual. O capítulo de socorro aparece mesmo que o catálogo ainda não tenha `socorro` (o alerta não depende de capítulo).

**E — Perfil vazio.** Nenhuma prioridade; a interface mostra a trilha geral (`quando-o-mes-nao-fecha`, `seus-direitos-basicos`, `fundo-de-emergencia` no catálogo demo) e convida ao Raio-X.

## 7. Trechos condicionais no capítulo

### 7.1 Semântica

Cada bloco de `BlocoConteudo` (`src/lib/conteudo/tipos.ts`) aceita `para?: CondicaoPerfil[]`.

- **Sem `para` (ou lista vazia):** bloco **geral** — aparece para todo mundo, com ou sem perfil.
- **Com `para`:** bloco **condicional** — aparece se **qualquer** condição listada estiver ativa no perfil (lógica OU). Para exigir duas condições juntas, use uma condição derivada (ex.: `filhoPequeno` já significa "tem filhos e filho pequeno").
- **Sem perfil:** apenas os blocos gerais aparecem; a tela mostra um convite ao Raio-X.
- **Com perfil:** blocos condicionais ativos aparecem com o selo **"Para você"** e um contorno de destaque; os demais são omitidos.
- **Filtragem:** `filtrarBlocosPorPerfil(blocos, condicoesAtivas)` é pura e devolve `{ bloco, paraVoce }[]`. A vitrine do laboratório (`/admin/laboratorio`) não passa condições e continua exibindo todos os blocos.
- **Combinações não viram expressão livre:** no CMS (`Artigos`), cada bloco tem `para` como seleção múltipla das condições de `CONDICOES` (em linguagem simples no painel: "Mostrar este trecho para quem: ☐ Tem filhos ☐ Mora de aluguel ☐ Mora no interior…"). A edição adaptativa com partes variáveis por tags do leitor continua fora de escopo por enquanto.

### 7.2 Exemplos no catálogo fictício

| Capítulo                 | Condição (`para`)                                                                                 | Trecho (resumo)                                                    |
| ------------------------ | ------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| `quando-o-mes-nao-fecha` | `rendaApertada`                                                                                   | lidar com o mês que não fecha sem culpa                            |
| `quando-o-mes-nao-fecha` | `moraSozinho`                                                                                     | cada despesa fixa pesa só sobre você; revisar uma conta por semana |
| `quando-o-mes-nao-fecha` | `moraComFamilia`                                                                                  | dividir contas com a família e combinar prioridades                |
| `quando-o-mes-nao-fecha` | `temFilhos`                                                                                       | gastos com filhos e prioridades da casa                            |
| `socorro-emergencia`     | `emergencia`                                                                                      | risco de perder a moradia e falta de comida em casa                |
| `beneficios-e-tarifas`   | `baixaRenda`, `rendaApertada`, `interior`, `semMoradiaFixa`, `sustentaOutros`                     | tarifa social, Cadastro Único, interior e moradia                  |
| `renda-extra-e-bicos`    | `fazBicos`, `trabalhoInformal`, `interior`, `desempregado`                                        | precificação, MEI, interior e primeiro bico                        |
| `curriculo-e-emprego`    | `desempregado`, `interior`, `trabalhoInformal`, `mulher`                                          | currículo, vaga básica, curso rápido                               |
| `golpes-financeiros`     | `sofreuGolpe`, `usaBets`                                                                          | o que fazer se já caiu em golpe                                    |
| `renegociar-dividas`     | `dividasAtrasadas`, `negativado`, `rendaApertada`, `temDividas`                                   | lista de dívidas, proposta que cabe no mês                         |
| `nome-sujo`              | `negativado`, `talvezNegativado`, `dividasAtrasadas`                                              | consultar CPF de graça e cobrança indevida                         |
| `dividas-com-agiota`     | `dividaAgiota`, `sofreuGolpe`, `interior`                                                         | proteção e canais de apoio, sem julgamento                         |
| `vicios-e-bets`          | `usaBets`, `fuma`, `bebe`, `temHabitoQueSuga`                                                     | apoio para reduzir bets, cigarro e álcool                          |
| `creche-e-rede-de-apoio` | `filhoPequeno`, `semRedeApoio`, `redeApoioParcial`, `trabalhaComCarteira`, `mulher`, `homem`      | creche, rede de apoio e licenças                                   |
| `imposto-familiar`       | `sustentaOutros`, `rendaApertada`, `mulher`                                                       | renda que sustenta a casa e prioridades                            |
| `fundo-de-emergencia`    | `rendaEquilibrada`, `baixaRenda`, `temFilhos`, `sonhoEstabilidade`                                | reserva pequena, começar pequeno                                   |
| `trabalho-e-carreira`    | `escala6x1`, `trabalhaComCarteira`, `fazBicos`, `trabalhoInformal`, `sonhoNegocio`, `sonhoEstudo` | direitos na escala 6x1, trocar de emprego, abrir negócio           |
| `transporte-e-trabalho`  | `longoDeslocamento`, `interior`, `baixaRenda`, `escala6x1`                                        | tempo no transporte, passagem e escala                             |
| `saude-e-trabalho`       | `saudeAfastaTrabalho`, `trabalhoInformal`, `rendaApertada`                                        | afastamento, direitos e renda                                      |
| `seus-direitos-basicos`  | `mulher`, `homem`, `trabalhoInformal`, `desempregado`, `interior`                                 | direitos trabalhistas e de consumidor                              |
| `sair-do-aluguel`        | `moraDeAluguel`, `financiaCasa`, `semMoradiaFixa`, `sonhoCasa`, `rendaEquilibrada`                | sair do aluguel, financiamento, plano do sonho                     |

Um teste automatizado garante que todos os `para` usam condições existentes em `CONDICOES` e que todos os 28 tópicos têm capítulo no catálogo fictício.

## 8. Contrato de cada página

Todas as telas seguem a mesma lógica: conteúdo vindo do servidor (`src/lib/conteudo/queries.ts` → CMS) + estado local do leitor vindo de `SessaoJornadaProvider` (cliente). A navegação da jornada fica no layout público do route group `src/app/(frontend)/(jornada)/layout.tsx`, usando a barra lateral (`SECOES_NAVEGACAO_JORNADA` em `src/lib/jornada/navegacao.ts` → `BarraLateral`): desktop fixa à esquerda, mobile em gaveta pelo botão "Menu"; a mesma barra é reaproveitada em `/admin`. Os grupos são `BEM-VINDO` (`/bem-vindo`), `RAIO-X financeiro` (`/raio-x`) / `seu MANUAL` (`/manual`), `todos os ARTIGOS` (`/artigos`), `canais de AJUDA` (`/ajuda`) / `SOBRE o projeto` (`/sobre`), `DÚVIDAS frequentes` (`/duvidas`) / `CONFIGURAÇÕES` (`/configuracoes`), mais o grupo `ADMIN` apenas quando há sessão staff (admin: `PAINEL administrativo`, `CONTEÚDOS adaptativos`, `LABORATÓRIO`, `painel de USUÁRIOS`, `INSTRUÇÕES administrativas` e `SAIR`; editor: `PAINEL administrativo` e `SAIR`); o rodapé mantém Progresso, Privacidade e o aviso educativo.

| Tela                       | Nó no fluxograma                      | Rota pública     | Fonte                                | Componente                                    |
| -------------------------- | ------------------------------------- | ---------------- | ------------------------------------ | --------------------------------------------- |
| Raiz                       | Chegada                               | `/`              | Estado local (redirector no cliente) | Redirector mínimo                             |
| Bem-vindo                  | Chegada sem perfil                    | `/bem-vindo`     | CMS                                  | `InicioJornada`                               |
| Manual                     | Plano pessoal                         | `/manual`        | CMS + perfil local                   | `PainelMeuManual`                             |
| Artigos                    | Catálogo                              | `/artigos`       | CMS (`Artigos`)                      | `ManualJornada`                               |
| Artigo                     | Leitura adaptada                      | `/artigos/[id]`  | CMS (`Artigos`) + perfil local       | `LeituraCapituloJornada` + `LeituraCapitulo`  |
| Raio-X                     | Consentimento + perguntas + resultado | `/raio-x`        | Local                                | `FluxoRaioX`                                  |
| Progresso                  | Lidos e continuar                     | `/progresso`     | CMS + progresso local                | `ProgressoJornada`                            |
| Ajuda/Emergência           | Ajuda imediata                        | `/ajuda`         | CMS (global `Ajuda`)                 | `EmergenciaJornada`                           |
| Privacidade                | Dados e apagar                        | `/privacidade`   | —                                    | `PrivacidadeJornada`                          |
| Sobre o projeto (apoio)    | O projeto e princípios                | `/sobre`         | CMS (global `Sobre`)                 | Página pública                                |
| Dúvidas frequentes (apoio) | Perguntas curtas                      | `/duvidas`       | CMS (global `Duvidas`)               | Página pública                                |
| Configurações (apoio)      | Aparência e dados do aparelho         | `/configuracoes` | —                                    | `ConfiguracoesJornada` + `ApagarDadosJornada` |

Redirecionamentos legados: `/meu-manual` → `/manual`, `/emergencia` → `/ajuda`, `/capitulos/[slug]` → `/artigos/{id}` (pelo slug interno sem exibir rascunhos/não publicados) ou 404, `/laboratorio` → `/admin/laboratorio`. As telas de apoio usam `metadataJornada` público (sem `noindex`); Ajuda, Sobre e Dúvidas vêm do CMS (valores padrão seguros quando o banco não responde) e não exibem selos de demonstração. Configurações mostra a aparência fixa (tema claro monocromático, sem alternância), a situação dos dados neste aparelho e reutiliza o fluxo "Apagar meus dados" de `ApagarDadosJornada` (também usado em Privacidade).

### 8.1 Raiz e Bem-vindo

- **Raiz `/`:** componente cliente mínimo espera a leitura do armazenamento local e redireciona com `router.replace` para `/manual` quando há perfil ou `/bem-vindo` quando não há. Nenhum dado do perfil sai do aparelho.
- **Bem-vindo (`/bem-vindo`):** dados de resumos de artigos publicados + canais de ajuda (props do servidor). Sem perfil: convite ao Raio-X, link para o manual completo e cartão de ajuda sempre visível. Com perfil: "Seu manual está pronto" com contagem de prioridades e lidos, status de salvamento, "Continuar de onde parei" (último artigo aberto) ou primeira prioridade em cartão, atalhos para Manual, Progresso e Raio-X.
- **Estados:** carregando (antes de ler o armazenamento), perfil salvo, perfil em memória, sem armazenamento local.

### 8.2 Manual e Artigos

- **Manual (`/manual`):** plano pessoal do leitor (ver 8.5); atalhos para o catálogo completo em `/artigos`.
- **Artigos (`/artigos`):** lista de artigos publicados (`getArtigosPublicos`) agrupada por `EIXOS`; igual para todos os perfis. Links de `CartaoCapitulo` levam a `/artigos/{id}` (ID numérico do Payload).
- **Estados:** lista vazia (nenhum artigo publicado) e erro de banco tratado pela query com fallback seguro.

### 8.3 Artigo

- **Dados:** artigo completo do CMS por ID (`getArtigoPublicoPorId`, somente publicado) com todos os blocos, `para` opcional, autor, fontes e data de revisão + condições ativas do perfil local.
- **Sem perfil:** apenas blocos gerais + aviso e botão "Fazer o Raio-X".
- **Com perfil:** blocos gerais + blocos condicionais ativos com selo "Para você"; aviso de que o artigo se adapta ao perfil.
- **Ação:** "Marcar como lido" (grava no progresso local) e "Registrar artigo aberto" ao abrir (para "Continuar de onde parei").
- **Estados:** ID inexistente ou não publicado → 404 (`notFound()`); carregando o armazenamento (não pisca trechos errados); modo sem salvar / sem armazenamento. Link antigo `/capitulos/{slug}` resolve pelo slug interno e redireciona para `/artigos/{id}` ou 404.

### 8.4 Raio-X

Quatro telas na mesma rota, sem respostas na URL:

1. **Introdução** — o que é, privacidade e prioridade de emergência; botão "Começar".
2. **Consentimento** — "Salvar neste aparelho" ou "Continuar sem salvar"; se o `localStorage` está indisponível, o botão de salvar fica desabilitado e um aviso explica que as respostas valem só na sessão.
3. **Perguntas** — uma por vez, com etapa atual, barra de progresso (`role="progressbar"`), "Voltar", "Pular esta pergunta" e "Avançar/Ver meu resultado"; `CampoOpcao` com alvo de toque ≥ 44 px; perguntas condicionais aparecem só quando cabem.
4. **Resultado** — alerta de emergência (se houver) no topo com canais e link para a página de emergência; status de salvamento; prioridades com motivo ou trilha geral; atalhos "Abrir meu manual", "Ver manual completo", "Refazer Raio-X".

- **Sem rede:** nenhuma resposta é enviada; o motor roda no navegador.
- **Estados:** carregando, sem armazenamento, perfil já existente (pré-preenche ao refazer), perfil vazio (força trilha geral).

### 8.5 Manual (plano pessoal)

- **Dados:** `recomendar(perfil, catálogo)` + canais de ajuda (global `Ajuda`).
- **Sem perfil:** trilha geral para começar + convite ao Raio-X.
- **Com perfil:** alerta de emergência quando ativo; resumo com contagem de prioridades e lidos; `<details>` "O que o seu perfil indica neste aparelho" com os rótulos das condições ativas; lista "Prioridades para você" com `CartaoRecomendado` (posição, horizonte, título, resumo, "Por que aparece para você", tempo, eixo, lido); ações "Ver todos os artigos", "Ver progresso" e "Refazer o Raio-X" com confirmação em linha (limpa o perfil e abre o Raio-X).
- **Estados:** sem perfil, com perfil, perfil salvo, perfil em memória, sem armazenamento, artigo lido.

### 8.6 Progresso

- **Dados:** progresso local (`lidos`, `ultimoCapitulo`) + resumos de artigos publicados.
- **Comportamento:** total de lidos com barra de progresso; "Continuar lendo" aponta para o último artigo aberto (`/artigos/{id}`); lista de artigos lidos com "Reler"; estado vazio com link para `/artigos`.
- **Estados:** sem dados, com dados, modo sem salvar, sem armazenamento. O progresso funciona sem perfil.

### 8.7 Ajuda/Eemergência

- **Dados:** global `Ajuda` no CMS (título, texto, nota, canais, primeiros passos, lembretes; fallback seguro quando o banco não responde) e artigo de socorro publicado.
- **Comportamento:** alerta com canais no topo; "Primeiros passos" numerados; "Lembretes"; cartão do artigo de socorro; aviso de que não substitui serviços de emergência, CRAS, Defensoria ou Procon.
- **Estados:** sempre acessível, com ou sem perfil, mesmo sem Raio-X; não depende de JavaScript para os canais. `/emergencia` redireciona para `/ajuda`.

### 8.8 Privacidade

- **Dados:** estado do armazenamento local (`consentimento`, se há perfil, quantidade de lidos).
- **Comportamento:** "O que está guardado neste aparelho"; "O que fica neste aparelho" (cita a chave `manual-do-bem:estado`, versão 1); "O que nunca é enviado"; "Apagar meus dados" com confirmação em linha e mensagem de resultado (`aria-live="polite"`).
- **Estados:** nada guardado (botão desabilitado), dados em memória, dados salvos, falha ao apagar, sem armazenamento.

### 8.9 Como uma página nasce do fluxograma

1. Escolha o **nó** do fluxograma mestre (ex.: "Meu manual") e confira a linha dele na tabela do catálogo (quais necessidades e regras o alimentam).
2. Defina **fonte de dados**: catálogo/artigos e telas de apoio vêm do servidor (`src/lib/conteudo/queries.ts` → CMS); perfil/progresso vêm do `SessaoJornadaProvider` (nunca do servidor).
3. Reaproveite os **componentes do kit** (`ShellPagina`, `Cartao`, `Selo`, `Botao`, `CartaoCapitulo`, `LeituraCapitulo`, `AlertaEmergencia`, `FontesOficiais`, `CampoOpcao`).
4. Cubra os **estados** listados na seção 8: sem perfil, com perfil, emergência, vazio, sem armazenamento, erro.
5. Para telas com perfil, passe sempre por `recomendar()` ou `filtrarBlocosPorPerfil()` — nunca duplique regra na página.
6. A rota pública fica sob `src/app/(frontend)/(jornada)/` e importa as queries do CMS; `src/conteudo-demo/` não é importado em `src/` pelas rotas públicas (só por `LaboratorioAdmin.tsx`).

## 9. Rastreabilidade documento → código e fases

### Fase 3 — implementado e promovido às rotas públicas

- **Módulos puros:** `src/lib/raio-x/topicos.ts`, `perfil.ts`, `perguntas.ts`, `motor.ts`, `armazenamento.ts`; `src/lib/progresso/progresso.ts`; `src/lib/jornada/rotas.ts` (rotas públicas na raiz).
- **Tipos:** `para?: CondicaoPerfil[]` em `BlocoConteudo` (`src/lib/conteudo/tipos.ts`), importado só como tipo.
- **Dados fictícios:** `src/conteudo-demo/capitulos.ts` (18 capítulos, 28 tópicos, fontes e URLs `example.org` marcadas como demonstração), `emergencia.ts`, `mapa.ts`, `apoio.ts` (Sobre e Dúvidas).
- **Componentes:** `FluxoRaioX`, `SessaoJornadaProvider`, `CartaoRecomendado`, `AvisoModoSalvamento`, `InicioJornada`, `PainelMeuManual`, `LeituraCapituloJornada`, `ProgressoJornada`, `PrivacidadeJornada`, `ManualJornada`, `EmergenciaJornada`, `ConfiguracoesJornada`, `ApagarDadosJornada`; ajustes em `LeituraCapitulo`, `ShellPagina`, `NavegacaoSite`, `FontesOficiais` e `BarraLateral` (que ganhou a seção `ADMIN` via `SecaoAdminSidebar`/`SecaoAdminNav`).
- **Rotas:** `src/app/(frontend)/(jornada)/` com `/` (redirector), `/bem-vindo`, `/manual`, `/artigos`, `/artigos/[id]`, `/raio-x`, `/progresso`, `/ajuda`, `/privacidade`, `/sobre`, `/duvidas`, `/configuracoes`, redirecionamentos legados e o layout público. O laboratório é a view `LaboratorioAdminView` em `/admin/laboratorio` (admin-only em qualquer ambiente, `src/lib/admin/acesso-view.ts` + `src/lib/auth/sessao.ts`); `/laboratorio` só redireciona. A página inicial antiga da Fase 1 foi excluída.
- **Testes:** `tests/raio-x-*.test.ts`, `tests/isolamento-conteudo-demo.test.ts`, `tests/jornada-demo.test.ts`, `tests/conteudo-artigos.test.ts`, `tests/eventos.test.ts`, `tests/admin-navegacao.test.ts`.

### Fase 4 — conteúdo real mínimo (implementada em 22/12/2026)

- CMS: coleção `Artigos` (ID numérico público, `slug` interno, `publicado`, autor padrão Lidriel, `fontes`, `blocos` com `para` como seleção múltipla de `CONDICOES`) e globais `Ajuda`, `Sobre` e `Duvidas`.
- Queries públicas cacheadas com tags `artigos`/`ajuda`/`sobre`/`duvidas` e eventos no `/revalidar`; seed idempotente `npm run db:seed:conteudo` (18 artigos + 3 globais; `--somente-se-vazio` roda no `vercel-build` para popular ambientes vazios) e migração `20261222_032858_artigos_e_paginas_apoio`.
- Rotas públicas da tabela da seção 8 lendo do CMS; redirecionamentos `/meu-manual`, `/emergencia`, `/capitulos/[slug]` e `/laboratorio`.
- Mesmos módulos puros e mesmo contrato de `localStorage` (versão 1); nada do perfil vai para o servidor. A vitrine `/admin/laboratorio` continua sem filtro de perfil.

### Fase 5 — CMS completo (próximo)

- Rascunhos/versões, pré-visualização segura e agendamento; Lexical e blocos guiados; `PaginaEmergencia` e canais oficiais revisados no CMS; tópicos sincronizados e imutáveis (`Topicos`), testes de contrato com `TOPICOS`; revalidação por slug; guia final.
- `socorro` deve ter uma página de emergência associada (`PaginaEmergencia`) e um artigo publicado para o link de socorro.

## 10. Checklist de validação e manutenção

**Conteúdo e catálogo**

- [ ] Os 28 tópicos canônicos existem em `TOPICOS` e cada um tem pelo menos um artigo publicado no catálogo (teste `jornada-demo` cobre o catálogo semeado).
- [ ] Todo `para` de bloco usa uma condição de `CONDICOES` (teste `jornada-demo` e `conteudo-artigos`).
- [ ] Fontes e datas de revisão visíveis; os artigos semeados mantêm `example.org` até revisão no painel, sem selos de demonstração no site público.
- [ ] Slug desconhecido em `topicos` do capítulo é ignorado pelo motor; tópico sem capítulo não gera indicação.

**Perguntas e perfil**

- [ ] Toda pergunta tem `id` igual a um campo de `Perfil` e opções válidas (teste `raio-x-perguntas`).
- [ ] Toda pergunta muda pelo menos uma condição ou recomendação, considerando o perfil-base das condicionais.
- [ ] Respostas de perguntas que ficaram inativas são limpas (`limparRespostasInativas`).
- [ ] Perfil corrompido ou versão antiga volta ao padrão sem quebrar.

**Motor**

- [ ] Emergência dispara `R0` e o alerta aparece sempre no topo (teste `raio-x-motor`).
- [ ] Ordem das prioridades segue `R0 → R8`; motivos presentes para todo item.
- [ ] Capítulos não se repetem nas prioridades; motivos complementares são unidos.
- [ ] Perfil vazio → trilha geral; tópico sem capítulo ignorado; saída determinística e sem mutação.

**Privacidade e armazenamento**

- [ ] Gravação só com consentimento explícito; "Continuar sem salvar" mantém em memória na sessão; recarregar descarta.
- [ ] Falha ou ausência de `localStorage` não quebra; modo sem armazenamento é informado na tela.
- [ ] "Apagar meus dados" remove perfil e progresso e mostra confirmação.
- [ ] Nenhuma rede/URL/log recebe respostas (teste estático `isolamento-conteudo-demo` + conferência manual na aba Rede).
- [ ] `conteudo-demo`, em `src/`, só é importado por `src/components/admin/LaboratorioAdmin.tsx` (origem do seed em `scripts/semear-conteudo.ts`, fora de `src/`); módulos de `raio-x`/`progresso` não usam rede, `fs`, `process.env` nem Payload.
- [ ] `/admin/laboratorio` exige admin em qualquer ambiente (sem login → `/admin/login`; editor → 404); `/laboratorio` só redireciona com `noindex/nofollow`.

**Visual e acessibilidade (conferência manual em 360 px e desktop)**

- [ ] Fluxo completo: `/` sem perfil → `/bem-vindo` → Raio-X (introdução, consentimento sem salvar e salvar, perguntas, resultado) → `/manual` → artigo com trechos "Para você" mudando entre perfis → marcar como lido → Progresso → Privacidade → Apagar meus dados; com perfil salvo, `/` cai em `/manual`.
- [ ] Caminho de emergência: alerta no topo do resultado e do Manual; `/ajuda` com canais do CMS, primeiros passos e artigo de socorro.
- [ ] Sem perfil: artigo mostra só blocos gerais + convite ao Raio-X.
- [ ] Sem armazenamento: botão "Salvar neste aparelho" desabilitado com aviso.
- [ ] Teclado/foco visível, alvos de toque ≥ 44 px, contraste AA, nenhum erro no console (exceto o aviso esperado do banco ausente em desenvolvimento).

**Como estender**

1. **Nova necessidade:** acrescentar o tópico em `TOPICOS` (`src/lib/raio-x/topicos.ts`), relacionar em `docs/FLUXO-ADAPTATIVO.md` (tabela da seção 5), criar regra no motor (se houver gatilho) e capítulo no CMS/demo. Atualizar testes.
2. **Nova pergunta:** adicionar em `PERGUNTAS`, campo em `VALORES_POR_CAMPO`, condição(ões) em `CONDICOES` e `condicoesDoPerfil`, regra/trecho afetado e teste "muda algo".
3. **Nova regra:** inserir em `REGRAS` na ordem de prioridade correta, com motivo acolhedor (função se depender de resposta crua), documentar na seção 6.2 e testar.
4. **Novo trecho condicional:** usar `para: ['condicao']` no bloco (CMS: seleção de condições) e conferir o filtro no capítulo.
