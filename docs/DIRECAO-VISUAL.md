# Direção visual — Manual do BEM

> Documento vivo da Fase 2. Registra as decisões visuais, o tom de voz, o kit de componentes, o mapa de telas e o inventário de ferramentas do MVP. A identidade escura veio da Fase 1 como **ponto de partida a validar** e foi refinada na paleta “Caderno noturno”, ainda sujeita à validação visual do mantenedor.

**Versão atual:** v3 (F2.3 — paleta “Caderno noturno” aplicada aos tokens e ao laboratório; mapa de telas e inventário da F2.2 aguardando validação do mantenedor).
**Onde ver:** `/laboratorio` (índice em `/laboratorio#mapa`) em desenvolvimento ou preview; em produção responde 404.

## 1. Intenção

O Manual do BEM é um manual de bolso para momentos de aperto e de reconstrução. O visual precisa transmitir **calma, clareza e dignidade**, não a estética de banco ou de app de investimentos. A pessoa lê no celular, muitas vezes cansada, com pouca bateria e internet instável.

Princípios:

1. **Clareza antes de pressa** — uma ideia por bloco, frases curtas, ações que cabem no dia de hoje.
2. **Dignidade no centro** — sem julgamento moral, sem culpa, sem promessa de enriquecimento.
3. **Urgência tem prioridade** — emergência tem bloco e cor próprios e nunca fica escondida no meio do texto.
4. **Toque e leitura confortáveis** — mobile-first a partir de 360 px, alvos ≥ 44 px, texto base 16–18 px, linhas generosas.
5. **Tema escuro como padrão** — conforto visual e economia de bateria; contraste WCAG AA em todo texto e componente interativo.

## 2. Paleta e tokens

Tokens ficam em `src/styles/globals.css` (`@theme`). Componentes usam classes de token; não espalhar cores hexadecimais cruas.

| Papel            | Token                      | Valor     | Uso                                          |
| ---------------- | -------------------------- | --------- | -------------------------------------------- |
| Fundo            | `--color-fundo`            | `#0b1412` | Fundo geral da página (tinta verde-escura)   |
| Superfície       | `--color-superficie`       | `#13201d` | Cartões e barras                             |
| Superfície alta  | `--color-superficie-alta`  | `#1b2c28` | Blocos "Saiba mais", estados hover e seleção |
| Borda            | `--color-borda`            | `#2b403a` | Divisores e contornos padrão                 |
| Borda forte      | `--color-borda-forte`      | `#466259` | Contornos de controles em destaque           |
| Texto            | `--color-texto`            | `#f5f2e9` | Texto principal (branco-papel quente)        |
| Texto suave      | `--color-texto-suave`      | `#bdc8c0` | Apoio, metadados e legendas                  |
| Destaque         | `--color-destaque`         | `#7adbc2` | Ações primárias, links e foco                |
| Destaque forte   | `--color-destaque-forte`   | `#55c7aa` | Hover de ação primária                       |
| Destaque suave   | `--color-destaque-suave`   | `#12352c` | Fundo de blocos de ação e seleção            |
| Destaque texto   | `--color-destaque-texto`   | `#04251e` | Texto sobre destaque                         |
| Alerta           | `--color-alerta`           | `#f4c45b` | Títulos e ícones de atenção                  |
| Alerta suave     | `--color-alerta-suave`     | `#382a12` | Fundo do bloco "Atenção"                     |
| Alerta borda     | `--color-alerta-borda`     | `#70551d` | Borda do bloco "Atenção"                     |
| Alerta texto     | `--color-alerta-texto`     | `#ffe4a8` | Texto do bloco "Atenção"                     |
| Emergência       | `--color-emergencia`       | `#ff9e8c` | Destaques de urgência e contatos             |
| Emergência suave | `--color-emergencia-suave` | `#3b1915` | Fundo do alerta de emergência                |
| Emergência borda | `--color-emergencia-borda` | `#7f3027` | Borda do alerta de emergência                |
| Emergência texto | `--color-emergencia-texto` | `#ffdcd5` | Texto do alerta de emergência                |

**Paleta “Caderno noturno” (F2.3):** tinta verde-escura no fundo, texto em branco-papel quente e superfícies levemente esverdeadas lembram um manual impresso à noite, em vez de um painel financeiro ou de um app de apostas. O verde-água sereno orienta a ação, o âmbar avisa sem alarmar e o coral fica reservado à emergência.

Regras de cor:

- Verde-água é a cor de ação e orientação; âmbar avisa sem alarmar; coral é reservado para emergência.
- Emergência não depende só de cor: tem ícone, rótulo "Emergência" e texto explicativo.
- Contraste conferido na Fase 2 para texto e estados; qualquer token novo precisa passar por WCAG AA antes de entrar no kit. Na paleta “Caderno noturno”, os pares principais ficam entre 7,9:1 e 16,7:1 (texto/fundo 16,7:1; texto/superfície 15,0:1; texto suave/superfície alta 8,5:1; destaque/fundo 11,3:1; alerta/superfície 10,3:1; emergência/superfície 8,4:1).

## 3. Tipografia

- **Títulos:** pilha serifada do sistema (`--font-titulo`: Iowan Old Style / Palatino / Georgia / Times New Roman). Dá tom de manual editorial e se diferencia de painéis genéricos, sem baixar fontes.
- **Interface e leitura:** pilha sans do sistema (`--font-sans`). Sem download de fontes, bom para internet lenta.
- **Hierarquia:** `h1` único por página, títulos de seção em serifado, corpo em sans com entrelinha 1.7–1.75.
- **Texto base:** 16–18 px; no capítulo, 17 px no celular e 18 px em telas maiores.
- **Títulos longos:** `text-balance`; parágrafos com `text-pretty`.

## 4. Espaçamento, formas e movimento

- Escala de espaçamento do Tailwind (múltiplos de 4 px); blocos de leitura com respiro vertical de 24 px.
- Raios: `--radius-cartao` (18 px) para cartões e alertas; `--radius-controle` (12 px) para botões e campos.
- Sombra de cartão discreta (`--shadow-cartao`), usada só para separar camadas no fundo escuro.
- Transições curtas de cor (150 ms). `prefers-reduced-motion` desliga animações e rolagem suave.
- Container de leitura: `max-w-2xl`; laboratório e telas de catálogo podem usar `max-w-4xl`.

## 5. Kit inicial de componentes (F2.1)

Todos em `src/components/`, recebendo dados via props e usando os tipos de `src/lib/conteudo/tipos.ts`:

- **Estrutura:** `ShellPagina` (link "Pular para o conteúdo", container, rodapé com aviso educativo) e `NavegacaoSite` (marca + links com alvo ≥ 44 px).
- **UI:** `Botao`/`BotaoLink` (primário, secundário, fantasma; estados hover, foco e desabilitado), `Cartao` e `Selo`.
- **Conteúdo:** `BlocoConteudo` (parágrafo, "Faça agora", "Atenção", "Saiba mais"), `FontesOficiais`, `LeituraCapitulo` (cabeçalho, tempo de leitura, data de revisão, tópicos, blocos e fontes) e `CartaoCapitulo`.
- **Emergência:** `AlertaEmergencia` com alto contraste, ícone, rótulo, canais e nota de contexto.
- **Raio-X:** `CampoOpcao` (rádio e checkbox) com cartão clicável, estado selecionado visível sem depender só de cor, foco visível e alvo de toque ≥ 44 px.

Regras:

- HTML semântico + tokens; nenhuma biblioteca de UI pesada, Storybook ou primitiva headless por enquanto.
- Ícones em SVG inline com `aria-hidden="true"` quando decorativos.
- Nenhum texto essencial dentro de imagem; toda mídia futura terá `alt` vindo do conteúdo.
- Componentes de conteúdo não importam Payload, banco ou env; permanecem reaproveitáveis no laboratório e no site.

## 6. Tom de voz

- Fala direta, curta e respeitosa: "Veja o que pode esperar" em vez de "você precisa urgente".
- Explica o porquê sem juridiquês e sem culpar a pessoa.
- Nunca promete enriquecimento, rendimento ou "saída fácil".
- Emergência acolhe e orienta: reconhece a urgência, diz o que fazer agora e indica canais oficiais.
- Deixa claro que é conteúdo educativo e não substitui CRAS, Defensoria, Procon, saúde ou emergência.

## 7. Dados fictícios e laboratório

- Conteúdo de demonstração vive em `src/conteudo-demo/` e só pode ser importado por arquivos de `src/app/(frontend)/laboratorio/`.
- O laboratório fica fora da navegação pública, com `noindex/nofollow` e `notFound()` quando `APP_ENV=prod`.
- Sinais de emergência e fontes nos dados fictícios são marcados como demonstração; nunca usar como orientação real.

## 8. Mapa de telas e estados da jornada

Na Fase 3, este mapa é montado dentro de `/laboratorio` com dados fictícios; na Fase 4, os mesmos componentes são promovidos para as rotas públicas trocando a fonte de dados. Os nomes de rota abaixo são a proposta do MVP e ficam sujeitos à validação do mantenedor.

Fluxo principal:

```text
Início ─┬→ Raio-X (introdução → consentimento → perguntas → resultado) → Meu manual → Capítulo
        ├→ Manual → Capítulo
        └→ Emergência (sempre acessível)

Progresso e Privacidade ficam no rodapé e no Meu manual; qualquer tela pode levar à Emergência.
```

| Tela            | Rota planejada      | Objetivo                                                                                       | Componentes principais                                                             | Estados e regras                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| --------------- | ------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Início**      | `/`                 | Apresentar o Manual do BEM e levar em um toque ao Raio-X, ao manual ou à ajuda imediata.       | Shell, hero editorial, botões, cartões, aviso educativo                            | Sem progresso salvo: convite para o Raio-X. Com progresso salvo: "Continuar de onde parei". Link de emergência visível. Se o catálogo estiver vazio, mantém Raio-X e Emergência.                                                                                                                                                                                                                                                                                                                                                                            |
| **Manual**      | `/manual`           | Catálogo de capítulos publicados por eixo, com resumo, tempo de leitura e data de revisão.     | Shell, `CartaoCapitulo`, selos, grade de cartões                                   | Com capítulos publicados. Vazio: mensagem acolhedora, sem beco sem saída, apontando para o Raio-X. Erro de leitura usa o fallback seguro. `/capitulos` redireciona para `/manual` (compatível com o mapa de revalidação).                                                                                                                                                                                                                                                                                                                                   |
| **Capítulo**    | `/capitulos/[slug]` | Ler um capítulo com blocos de ação, atenção e fontes oficiais.                                 | `LeituraCapitulo`, `BlocoConteudo`, `FontesOficiais`, `AlertaEmergencia`           | Somente publicado. Rascunho ou slug inexistente: 404 sem revelar rascunho. Data de revisão e fontes sempre visíveis. Capítulo de socorro pode aparecer no topo de recomendações de emergência.                                                                                                                                                                                                                                                                                                                                                              |
| **Raio-X**      | `/raio-x`           | Montar o manual pessoal com perguntas progressivas, sem enviar respostas ao servidor.          | `CampoOpcao`, barra de progresso, botões, `AlertaEmergencia`, cartões de resultado | Quatro etapas na mesma rota (sem respostas na URL): introdução; consentimento; perguntas; resultado. Introdução explica tempo e privacidade e oferece continuar ou recomeçar. Consentimento antecede qualquer gravação: "Salvar neste aparelho" ou "Continuar sem salvar". Perguntas: uma etapa por vez, voltar/avançar, "Prefiro não responder" disponível, teclado completo. Resultado: sinal de emergência tem prioridade absoluta (alerta + socorro no topo); tópico sem capítulo publicado não gera indicação; sempre existe trilha geral de fallback. |
| **Meu manual**  | `/meu-manual`       | Mostrar o plano pessoal priorizando sobrevivência e direitos antes de poupança e investimento. | Cartões de prioridade, `AlertaEmergencia`, `CartaoCapitulo`, botões                | Com plano salvo: prioridades ordenadas e atalhos para capítulos publicados. Sem plano: estado vazio com CTA para o Raio-X. Se havia emergência marcada, alerta no topo. Refazer o Raio-X pede confirmação.                                                                                                                                                                                                                                                                                                                                                  |
| **Progresso**   | `/progresso`        | Retomar a leitura e ver o que já foi lido.                                                     | Lista de capítulos, botões, estado vazio                                           | Vazio: explica que o progresso aparece ao marcar capítulos como lidos. Com dados: "Continuar lendo" e capítulos lidos. "Apagar meus dados" com confirmação. Tudo no aparelho, nada em nuvem.                                                                                                                                                                                                                                                                                                                                                                |
| **Emergência**  | `/emergencia`       | Dar ajuda imediata: canais oficiais, primeiros passos e capítulo de socorro.                   | `AlertaEmergencia`, lista de canais, botões, fonte e data de revisão               | Sempre acessível no cabeçalho e no rodapé, sem depender de respostas. Conteúdo versionado no código na Fase 4 e no CMS na Fase 5. Nunca pede login nem dados pessoais.                                                                                                                                                                                                                                                                                                                                                                                      |
| **Privacidade** | `/privacidade`      | Explicar em linguagem simples o que fica no aparelho, o que nunca é enviado e como apagar.     | Texto editorial, blocos "Saiba mais"/"Atenção", botão destrutivo com confirmação   | Com dados salvos ou sem dados. "Apagar meus dados" remove respostas e progresso do `localStorage` e confirma o resultado. Se o armazenamento estiver indisponível, avisa que a sessão funciona sem salvar.                                                                                                                                                                                                                                                                                                                                                  |

Estados globais:

- **Carregando:** páginas públicas usam renderização no servidor; quando houver dado local, o primeiro quadro mostra estado neutro sem piscar conteúdo incorreto.
- **Vazio:** todo estado vazio tem explicação e próximo passo (nunca só "nada encontrado").
- **Erro:** falha de banco ou CMS cai no fallback seguro já existente; 404 explica que o capítulo pode ter sido movido ou ainda não foi publicado, sem expor rascunhos.
- **Sem `localStorage`:** o Raio-X e o progresso continuam funcionando em memória naquela sessão, com aviso claro de que nada será salvo.
- **Sem rede:** dados pessoais e ações locais não dependem de rede; leitura de capítulos e catálogo avisam quando não for possível buscar conteúdo novo.
- **Emergência:** qualquer sinal de emergência tem prioridade visual sobre o restante, com ícone, rótulo, texto e canais oficiais.

Navegação: cabeçalho com Início, Manual, Raio-X, Meu manual e link **Emergência** sempre visível; rodapé com Emergência, Privacidade e o aviso educativo.

## 9. Inventário de ferramentas do MVP

| Ferramenta               | O que faz                                                                                     | Onde os dados ficam                           | Fase    |
| ------------------------ | --------------------------------------------------------------------------------------------- | --------------------------------------------- | ------- |
| **Raio-X progressivo**   | Perguntas em etapas montam o perfil e acionam o motor puro de recomendação.                   | Somente no aparelho, após consentimento       | 3 (lab) |
| **Manual pessoal**       | Ordena prioridades: sobrevivência e direitos antes de poupança e investimento.                | Somente no aparelho                           | 3 (lab) |
| **Catálogo/manual**      | Lista capítulos publicados por eixo e tópico.                                                 | CMS público (mock na Fase 3)                  | 3 (lab) |
| **Leitura de capítulo**  | Blocos de conteúdo, "Faça agora", "Atenção", "Saiba mais", fontes oficiais e data de revisão. | CMS público (mock na Fase 3)                  | 3 (lab) |
| **Progresso de leitura** | Marca capítulos lidos e o último ponto de leitura.                                            | Somente no aparelho                           | 3 (lab) |
| **Emergência**           | Canais oficiais, primeiros passos e capítulo de socorro, sempre a um toque.                   | Código (Fase 4) e CMS (Fase 5)                | 3–5     |
| **Privacidade e apagar** | Explica o armazenamento local e permite apagar respostas e progresso.                         | Somente no aparelho                           | 3 (lab) |
| **Verificação visual**   | Screenshots 360 px/desktop, foco e teclado antes de promover telas.                           | Evidência de revisão (não versionada no repo) | 2–6     |

Fica **explicitamente fora do MVP**:

- Login, conta, sincronização entre aparelhos, nuvem e multi-dispositivo.
- Busca textual, filtros avançados e recomendações por popularidade.
- Comentários, fórum, comunidade e compartilhamento social.
- Simuladores ou calculadoras de investimento, rastreador de gastos, metas financeiras, gamificação, notificações e streaks.
- Chatbot, IA generativa, diagnóstico ou conselho financeiro personalizado.
- Pagamentos, assinaturas, anúncios, analytics individual, cookies de rastreio e pixels de terceiros.
- Exportação em PDF, impressão dedicada, PWA/offline completo e app nativo.
- Tema claro e múltiplos idiomas.
- Operação completa de CMS (tópicos, Lexical, rascunhos/versões, preview, revalidação por slug) antes da Fase 5.
- Storybook, biblioteca de UI pesada ou primitivas headless sem necessidade real.

Critério para incluir algo novo: resolve uma dor concreta da jornada de sobrevivência e direitos, funciona sem login e sem enviar dados pessoais ao servidor, e é aprovado e registrado neste documento.

## 10. Fluxo de verificação visual e guardrails do laboratório

Rotina para cada alteração visual (Fases 2–3; na Fase 6 o Playwright assume a regressão visual):

1. Rodar `npm run dev` e abrir `http://localhost:3000/laboratorio` (ou a tela em validação dentro de `/laboratorio`). Com `APP_ENV=prod`, a rota deve responder 404.
2. Capturar screenshots de página inteira em **360 × 800 px** (mínimo mobile) e **1280 × 900 px** (desktop); 390 × 844 px é opcional. Anexar à issue/PR ou mostrar ao mantenedor — não commitar imagens no repositório.
3. Conferir no mínimo: sem rolagem horizontal em 360 px; texto de leitura em 16–18 px; alvos de toque ≥ 44 px; contraste WCAG AA (os pares de token da F2.1 ficaram entre 7,8:1 e 17,6:1); hierarquia com um único `h1`; foco visível; estados vazio, erro, carregando, desabilitado e selecionado; `prefers-reduced-motion`.
4. Passe de teclado: `Tab` pelo link "Pular para o conteúdo", cabeçalho, botões e campos; `Enter`/`Espaço` acionam; setas mudam rádio; foco não fica preso nem invisível.
5. Conferir o console: sem erros de aplicação. Avisos de fallback do banco em ambiente local sem banco são esperados e documentados.
6. Mostrar as evidências ao mantenedor. Só depois de aprovado o visual é promovido para as rotas reais; a decisão ou ajuste fica registrado neste documento.
7. Antes de fechar a tarefa: `npm run lint`, `npm run typecheck`, `npm test` e `npm run build`; e confirmar que `src/conteudo-demo/` só é importado por arquivos de `/laboratorio`.

Guardrails do laboratório:

- `APP_ENV=prod` → `notFound()`; `robots` com `index: false` e `follow: false`; fora da navegação pública, do sitemap e do robots.
- Dados fictícios vivem em `src/conteudo-demo/` e são importados apenas por `src/app/(frontend)/laboratorio/`; nunca em rotas públicas, queries, cache ou metadados.
- Emergência fictícia sempre marcada como demonstração; nunca usar como orientação real.
- Nenhuma resposta de Raio-X, progresso ou dado pessoal sai do aparelho, nem no laboratório.
- Sem schema, migração, coleção, global, hook ou nova dependência de UI durante a Fase 2.
- Vitest cobre apenas lógica pura (como a guarda `laboratorioDisponivel`); testes de navegador entram na Fase 6.

## 11. Decisões registradas e pendências de aprovação

Registradas na F2.1:

- Tema escuro calmo como padrão, com títulos em serifa do sistema e interface/leitura em sans do sistema.
- Verde-água para ação, âmbar para atenção e coral reservado à emergência, sempre acompanhados de ícone, rótulo e texto.
- Kit inicial em `src/components/` com HTML semântico e tokens; laboratório é o "Storybook leve".

Propostas na F2.2, **aguardando validação do mantenedor**:

- Mapa de telas e rotas planejadas (seção 8): `/manual`, `/capitulos/[slug]`, `/raio-x`, `/meu-manual`, `/progresso`, `/emergencia`, `/privacidade`.
- Inventário de ferramentas e lista explícita do que fica fora do MVP (seção 9).
- Fluxo de consentimento em duas opções ("Salvar neste aparelho" ou "Continuar sem salvar") antes de qualquer gravação local.
- Fluxo de verificação visual e guardrails do laboratório (seção 10).

Registrada na F2.3, **aguardando validação visual do mantenedor**:

- Paleta “Caderno noturno”: tinta verde-escura, branco-papel quente, verde-água sereno para ação, âmbar para atenção e coral para emergência, aplicada aos tokens e ao laboratório.

Ajustes de identidade após a revisão do mantenedor continuam abertos e devem ser registrados aqui antes da Fase 3.

Registrado na Fase 3 (jornada adaptativa no laboratório, **aguardando validação do mantenedor**):

- **Decisão de adaptação:** o perfil do leitor decide **quais capítulos são recomendados e em que ordem** (motor puro no navegador, regras R0–R8, sempre com motivo visível) e, dentro do capítulo, o texto tem **blocos gerais + blocos condicionais** marcados com `para` (condições derivadas do perfil), filtrados no navegador. Sem perfil, aparecem só blocos gerais e convite ao Raio-X.
- **Mapa em fluxograma:** `docs/FLUXO-ADAPTATIVO.md` passa a ser a fonte de verdade de necessidades (N01–N28), perguntas, condições, regras e contrato das telas, complementando o mapa visual desta seção.
- **Telas navegáveis no laboratório:** as 8 telas da seção 8 estão implementadas sob `/laboratorio/jornada` com dados fictícios, guarda de produção e `noindex/nofollow`: Início (`/laboratorio/jornada`), Manual (`/manual`), Capítulo (`/capitulos/[slug]`), Raio-X (`/raio-x`), Meu manual (`/meu-manual`), Progresso (`/progresso`), Emergência (`/emergencia`) e Privacidade (`/privacidade`). A página `/laboratorio` ganhou a seção "Telas da jornada (demonstração)" com links.
- **Dados só no aparelho:** consentimento em duas opções antes de gravar (`manual-do-bem:estado` v1); "Continuar sem salvar" mantém perfil e progresso em memória na sessão; "Apagar meus dados" remove tudo; sem `localStorage`, aviso claro e fluxo continua.
- **Verificação manual realizada (Fase 3):** percorridas as telas em 360 px e 1280 px com dois perfis distintos (com e sem emergência), sem perfil, sem salvar, sem `localStorage` e depois de apagar dados; nenhuma resposta do Raio-X em requisições ou URL; console limpo exceto pelo aviso esperado de fallback do banco ausente em desenvolvimento.
- **Continua fora (Fase 4 em diante):** rotas públicas reais, coleções/queries do CMS, preview, revalidação por slug e canais reais de emergência.
