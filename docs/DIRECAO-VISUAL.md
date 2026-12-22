# Direção visual — Manual do BEM

> Documento vivo da Fase 2. Registra as decisões visuais, o tom de voz, o kit de componentes, o mapa de telas e o inventário de ferramentas do MVP. A identidade escura da Fase 1 e a paleta “Caderno noturno” (F2.3) foram substituídas na revisão v4 pela direção **Monocromo claro**, ainda sujeita à validação visual do mantenedor.

**Versão atual:** v7 (cabeçalho mobile de 64 px com menu só por ícone e marca sem subtítulo, painel em português com view de conta e revisão de layout sem sobreposições/cortes).
**Onde ver:** site público `/` (redireciona para `/bem-vindo` sem Raio-X ou `/manual` com perfil) e `/admin` (painel no design do site); a vitrine fica em `/admin/laboratorio` (índice em `/admin/laboratorio`), restrita a admin em qualquer ambiente — sem login redireciona para `/admin/login` e editor recebe 404; `/laboratorio` apenas redireciona para lá.

## 1. Intenção

O Manual do BEM é um manual de bolso para momentos de aperto e de reconstrução. O visual precisa transmitir **calma, clareza e dignidade**, não a estética de banco ou de app de investimentos. A pessoa lê no celular, muitas vezes cansada, com pouca bateria e internet instável.

Princípios:

1. **Clareza antes de pressa** — uma ideia por bloco, frases curtas, ações que cabem no dia de hoje.
2. **Dignidade no centro** — sem julgamento moral, sem culpa, sem promessa de enriquecimento.
3. **Urgência tem prioridade** — emergência tem bloco invertido próprio (fundo preto, texto branco, borda grossa, ícone e rótulo) e nunca fica escondida no meio do texto.
4. **Toque e leitura confortáveis** — mobile-first a partir de 360 px, alvos ≥ 44 px, texto base 16–18 px, linhas generosas.
5. **Tema claro monocromático como padrão** — do branco ao preto, zero cor; contraste WCAG AA em todo texto e componente interativo. Não há alternância de tema nem modo escuro.

## 2. Paleta e tokens

Tokens ficam em `src/styles/globals.css` (`@theme`). Componentes usam classes de token; não espalhar cores hexadecimais cruas.

| Papel            | Token                      | Valor     | Uso                                                |
| ---------------- | -------------------------- | --------- | -------------------------------------------------- |
| Fundo            | `--color-fundo`            | `#ffffff` | Fundo geral da página e superfícies                |
| Superfície       | `--color-superficie`       | `#ffffff` | Cartões e barras                                   |
| Superfície alta  | `--color-superficie-alta`  | `#f4f4f5` | Blocos "Saiba mais", "Atenção", hover e seleção    |
| Borda            | `--color-borda`            | `#c4c4c8` | Divisores e contornos decorativos                  |
| Borda forte      | `--color-borda-forte`      | `#525252` | Contornos de controles interativos                 |
| Texto            | `--color-texto`            | `#0a0a0a` | Texto principal (tinta preta)                      |
| Texto suave      | `--color-texto-suave`      | `#525252` | Apoio, metadados e legendas                        |
| Destaque         | `--color-destaque`         | `#0a0a0a` | Ações primárias, links, foco e bordas de destaque  |
| Destaque forte   | `--color-destaque-forte`   | `#262626` | Hover de ação primária                             |
| Destaque suave   | `--color-destaque-suave`   | `#f0f0f0` | Fundo de seleção e blocos de ação                  |
| Destaque texto   | `--color-destaque-texto`   | `#ffffff` | Texto e ícones sobre destaque                      |
| Alerta           | `--color-alerta`           | `#0a0a0a` | Títulos e ícones de atenção                        |
| Alerta suave     | `--color-alerta-suave`     | `#f4f4f5` | Fundo do bloco "Atenção"                           |
| Alerta borda     | `--color-alerta-borda`     | `#0a0a0a` | Borda grossa do bloco "Atenção"                    |
| Alerta texto     | `--color-alerta-texto`     | `#171717` | Texto do bloco "Atenção"                           |
| Emergência       | `--color-emergencia`       | `#ffffff` | Destaques, contatos e foco sobre o bloco invertido |
| Emergência suave | `--color-emergencia-suave` | `#0a0a0a` | Fundo do alerta de emergência (bloco invertido)    |
| Emergência borda | `--color-emergencia-borda` | `#0a0a0a` | Borda grossa do alerta de emergência               |
| Emergência texto | `--color-emergencia-texto` | `#ffffff` | Texto do alerta de emergência                      |

**Paleta “Monocromo claro” (v4):** papel branco, tinta preta e cinzas neutros, sem nenhuma cor. O visual lembra um manual impresso ou um caderno de anotações: superfícies planas, bordas finas e tipografia editorial. Emergência e atenção se distinguem por contraste invertido, borda grossa, ícone e rótulo.

Regras de cor e contraste:

- Zero cor: nenhum token usa matiz. A hierarquia vem de contraste (preto/branco), peso tipográfico, bordas e ícones.
- Emergência é um bloco invertido (fundo `#0a0a0a`, texto branco, borda grossa, ícone, selo "Emergência" e canais). Atenção usa fundo cinza-claro, borda esquerda preta de 4 px e ícone de alerta.
- Estados selecionados não dependem só de preenchimento: `CampoOpcao` marca com borda e barra lateral preta, além do fundo.
- Controle interativo usa `borda-forte` (`#525252`, 7,8:1 contra o fundo) para contorno perceptível; `borda` é para divisores decorativos.
- Contraste conferido na revisão v4 (WCAG AA): texto/fundo 19,8:1; texto-suave/fundo 7,8:1; texto-suave/superfície-alta 7,1:1; destaque-texto/destaque 19,8:1; destaque-texto/destaque-forte 15,1:1; alerta-texto/alerta-suave 16,3:1; emergência-texto/emergência-suave 19,8:1. Qualquer token novo precisa passar por WCAG AA antes de entrar no kit.

## 3. Tipografia

- **Títulos:** pilha serifada do sistema (`--font-titulo`: Iowan Old Style / Palatino / Georgia / Times New Roman). Dá tom de manual editorial e se diferencia de painéis genéricos, sem baixar fontes.
- **Interface e leitura:** pilha sans do sistema (`--font-sans`). Sem download de fontes, bom para internet lenta.
- **Hierarquia:** `h1` único por página, títulos de seção em serifado, corpo em sans com entrelinha 1.7–1.75.
- **Texto base:** 16–18 px; no capítulo, 17 px no celular e 18 px em telas maiores.
- **Títulos longos:** `text-balance`; parágrafos com `text-pretty`.

## 4. Espaçamento, formas e movimento

- Escala de espaçamento do Tailwind (múltiplos de 4 px); blocos de leitura com respiro vertical de 24 px.
- Raios: `--radius-cartao: 0` e `--radius-controle: 0` — janelas pontiagudas, sem curvas grandes em cartões, botões, selos, campos, barras de progresso ou marcas.
- Sem sombras: superfícies planas separadas apenas por borda de 1 px (ou 2 px em destaque). `--shadow-cartao` foi removido.
- Transições curtas de cor (150 ms). `prefers-reduced-motion` desliga animações e rolagem suave.
- Container de leitura: `max-w-5xl` (largura `leitura`); telas de catálogo/laboratório usam `max-w-6xl` (`largura="ampla"`). Com a barra lateral, a coluna de conteúdo fica ao lado de ~264 px fixos à esquerda.
- Movimento mínimo e conteúdo minimalista: sem ornamento, um foco por tela, espaço em branco como respiro.

## 5. Kit inicial de componentes (F2.1; revisado na v4)

Todos em `src/components/`, recebendo dados via props e usando os tipos de `src/lib/conteudo/tipos.ts`:

- **Estrutura:** `ShellPagina` (link "Pular para o conteúdo" e container, sem rodapé) e `NavegacaoSite` (marca quadrada + links com alvo ≥ 44 px). Para telas com navegação principal, `ShellPagina` aceita `secoesNavegacao` e renderiza `BarraLateral` (`'use client'`) em grade `lg:grid-cols-[264px_minmax(0,1fr)]`:
  - **Desktop (`lg+`):** coluna esquerda fixa/sticky de 264 px com marca no topo (apenas quadrado “B” + “Manual do BEM”, sem subtítulo), grupos separados por linhas finas e itens `min-h-11` com a palavra enfatizada em caixa alta. Item ativo usa `usePathname()`, `aria-current="page"`, texto preto, borda esquerda preta e fundo cinza-claro; prefixos relacionados marcam o item pai (`/artigos/*` → todos os ARTIGOS; `/privacidade` e `/progresso` → CONFIGURAÇÕES). Cada item aponta para a parte em maiúscula do rótulo como caminho: `BEM-VINDO` → `/bem-vindo`, `RAIO-X financeiro` → `/raio-x`, `seu MANUAL` → `/manual`, `todos os ARTIGOS` → `/artigos`, `canais de AJUDA` → `/ajuda`, `SOBRE o projeto` → `/sobre`, `DÚVIDAS frequentes` → `/duvidas`, `CONFIGURAÇÕES` → `/configuracoes`.
  - **Mobile (< `lg`):** barra superior fixa de 64 px com marca sem subtítulo e botão de menu só com ícone 44×44 (`aria-label` dinâmico, `aria-expanded`, `aria-controls`; estado aberto invertido); o cabeçalho se recolhe ao rolar para baixo e reaparece ao rolar para cima. A gaveta lateral usa `<dialog>` nativo com `showModal()` (topo de 64 px com “Menu” + botão X 44×44, foco preso, `Esc` fecha, clique no backdrop fecha, foco volta ao botão, fecha ao navegar), alvos ≥ 44 px e rolagem vertical própria.
  - Grupos da jornada em `src/lib/jornada/navegacao.ts` (`SECOES_NAVEGACAO_JORNADA` e `RODAPE_JORNADA`): `BEM-VINDO` · `RAIO-X financeiro` ¦ `seu MANUAL` · `todos os ARTIGOS` · `canais de AJUDA` ¦ `SOBRE o projeto` · `DÚVIDAS frequentes` ¦ `CONFIGURAÇÕES`. A marca e os estilos da barra ficam em `src/styles/barra-lateral.css` (classes `.bl-*`, tamanhos em px), compartilhados com o `/admin` para que a sidebar seja idêntica nos dois contextos.
  - **Seção `ADMIN` (somente com sessão staff):** `ShellPagina` repassa `secaoAdmin` para a `BarraLateral` (desktop e gaveta mobile); `SecaoAdminSidebar` (servidor, dentro de `<Suspense>`) + `SecaoAdminNav` (cliente) mostram atalhos por papel (`src/lib/admin/navegacao.ts`): admin vê `PAINEL administrativo` (`/admin/painel`), `CONTEÚDOS adaptativos` (`/admin/conteudo`), `LABORATÓRIO de design` (`/admin/laboratorio`), `painel de USUÁRIOS` (`/admin/usuarios`), `INSTRUÇÕES administrativas` (`/admin/instrucoes`) e `SAIR` (`/admin/sair`); editor vê `PAINEL administrativo` e `SAIR`; deslogado, nada aparece. `SAIR` usa o mesmo estilo dos demais itens (sem `bl-logout-label`) e `/admin/sair` usa `prefetch={false}`. `CONTEÚDOS adaptativos` fica ativo também nas rotas nativas de artigos/mídia/globais; `painel de USUÁRIOS` em `/admin/collections/usuarios`; `/admin/painel` mantém `/admin` ativo.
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

## 7. Dados fictícios, laboratório e painel admin

- Conteúdo de demonstração vive em `src/conteudo-demo/` e, em `src/`, só pode ser importado por `src/components/admin/LaboratorioAdmin.tsx` (há teste estático); fora de `src/`, `scripts/semear-conteudo.ts` usa os dados como origem do seed, removendo os avisos de demonstração. Nunca em queries, cache, metadados ou módulos puros (`lib/raio-x`, `lib/progresso`).
- A vitrine fica em `/admin/laboratorio`, dentro do painel, fora da navegação pública, acessível **apenas para admin em qualquer ambiente, inclusive produção**: sem login → `/admin/login`; logado sem papel admin → 404. `/laboratorio` é só um redirecionamento com `noindex/nofollow`.
- Nos dados fictícios do laboratório, sinais de emergência e fontes são marcados como demonstração (“Demonstração · …”, fontes `example.org`); nunca usar como orientação real. No site público, o conteúdo publicado vem do CMS (os artigos semeados mantêm `example.org` até revisão no painel e não exibem selos de demonstração).
- **Painel `/admin` no design do site (v7):** tema claro monocromático fixo (`admin.theme: 'light'`), rótulos nativos em português (`i18n` com `pt` de `@payloadcms/translations/languages/pt`, fallback `pt`), marca “B” + “Manual do BEM” (`MarcaAdmin`), login com boas-vindas (`LoginAdmin`), dashboard com cartões `CONTEÚDOS`, `LABORATÓRIO`, `USUÁRIOS` e `INSTRUÇÕES` (`DashboardAdmin`, sem `Mídias` nem `Configurações do site`) e a **mesma `BarraLateral` do site** (`NavAdmin` renderiza `BarraLateral` + `SecaoAdminNav` com os grupos públicos preservados; no fim, a seção `ADMIN` com `PAINEL administrativo`, `CONTEÚDOS adaptativos`, `LABORATÓRIO de design`, `painel de USUÁRIOS`, `INSTRUÇÕES administrativas` e `SAIR` — editor vê só `PAINEL administrativo` e `SAIR`). Rotas amigáveis com views próprias: `/admin/painel`, `/admin/conteudo` (lista de `Artigos`, aceita staff), `/admin/laboratorio`, `/admin/usuarios` (com atalho 44×44 para a conta), `/admin/usuarios/account` (conta, `AccountView` para staff), `/admin/instrucoes` (restritas a admin) e `/admin/sair` (logout nativo); títulos de metadados legíveis. Estilos em `src/styles/payload-admin.css`, `src/styles/barra-lateral.css` e `src/styles/laboratorio-admin.css`, importados depois de `@payloadcms/next/css`, com os mesmos tokens, cantos retos, superfícies planas e foco visível do site. O admin força raiz de 16 px (o Payload usa 13 px), `--base: 20px` e corpo 16 px/1,65, com títulos em px, para as fontes ficarem iguais às da home; a grade usa 264 px + conteúdo a partir de 1024 px, com linhas `auto minmax(0,1fr)` no mobile para não abrir vão sob o cabeçalho. O botão invisível `.collapsible__toggle` fica transparente (sem “Alternar bloco” sobre as caixas editáveis) e inputs internos de select/título de bloco (`.rs__input`, `.section-title__input`) ficam fora dos estilos genéricos de campo; no mobile, título e metadados do documento quebram linha em vez de cortar.

## 8. Mapa de telas e estados da jornada

As rotas abaixo estão no ar na raiz e, desde a Fase 4, leem o conteúdo do CMS (`Artigos`, `Ajuda`, `Sobre`, `Duvidas`); o nome das rotas foi validado pelo mantenedor e segue a parte em maiúscula do rótulo.

Fluxo principal:

```text
Raiz / ─┬→ (sem perfil no aparelho) BEM-VINDO ─→ Raio-X (introdução → consentimento → perguntas → resultado) → Meu manual → Artigo
        ├→ (com perfil no aparelho) Meu manual
        └→ todos os ARTIGOS → Artigo

Progresso e Privacidade ficam acessíveis em Configurações e no Meu manual; o `ShellPagina` não tem rodapé; qualquer tela pode levar à Ajuda.
```

| Tela            | Rota pública    | Objetivo                                                                                       | Componentes principais                                                             | Estados e regras                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| --------------- | --------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Raiz**        | `/`             | Decidir no aparelho o ponto de entrada (sem enviar dados ao servidor).                         | Componente cliente mínimo                                                          | Com perfil do Raio-X salvo: redireciona para `/manual`. Sem perfil: redireciona para `/bem-vindo`. A decisão lê apenas o armazenamento local.                                                                                                                                                                                                                                                                                                                                                                                                             |
| **Bem-vindo**   | `/bem-vindo`    | Apresentar o Manual do BEM e levar em um toque ao Raio-X, ao manual ou à ajuda imediata.       | Shell, hero editorial, botões, cartões, aviso educativo                            | Sem progresso salvo: convite para o Raio-X. Com progresso salvo: "Continuar de onde parei". Link de ajuda visível. Se o catálogo estiver vazio, mantém Raio-X e Ajuda.                                                                                                                                                                                                                                                                                                                                                                                    |
| **Manual**      | `/manual`       | Mostrar o plano pessoal priorizando sobrevivência e direitos antes de poupança e investimento. | Cartões de prioridade, `AlertaEmergencia`, `CartaoCapitulo`, botões                | Com plano salvo: prioridades ordenadas e atalhos para artigos publicados. Sem plano: estado vazio com CTA para o Raio-X. Se havia emergência marcada, alerta no topo. Refazer o Raio-X pede confirmação.                                                                                                                                                                                                                                                                                                                                                  |
| **Artigos**     | `/artigos`      | Catálogo de artigos publicados por eixo, com resumo, tempo de leitura e data de revisão.       | Shell, `CartaoCapitulo`, selos, grade de cartões                                   | Com artigos publicados. Vazio: mensagem acolhedora, sem beco sem saída, apontando para o Raio-X. Erro de leitura usa o fallback seguro.                                                                                                                                                                                                                                                                                                                                                                                                                   |
| **Artigo**      | `/artigos/[id]` | Ler um artigo com blocos de ação, atenção e fontes oficiais.                                   | `LeituraCapitulo`, `BlocoConteudo`, `FontesOficiais`, `AlertaEmergencia`           | ID numérico do CMS; somente publicado. Inexistente/não publicado: 404 sem revelar rascunho. Data de revisão, autoria (Lidriel por padrão) e fontes sempre visíveis. Artigo de socorro pode aparecer no topo de recomendações de emergência. Links antigos `/capitulos/[slug]` redirecionam para `/artigos/{id}` pelo slug interno.                                                                                                                                                                                                                        |
| **Raio-X**      | `/raio-x`       | Montar o manual pessoal com perguntas progressivas, sem enviar respostas ao servidor.          | `CampoOpcao`, barra de progresso, botões, `AlertaEmergencia`, cartões de resultado | Quatro etapas na mesma rota (sem respostas na URL): introdução; consentimento; perguntas; resultado. Introdução explica tempo e privacidade e oferece continuar ou recomeçar. Consentimento antecede qualquer gravação: "Salvar neste aparelho" ou "Continuar sem salvar". Perguntas: uma etapa por vez, voltar/avançar, "Prefiro não responder" disponível, teclado completo. Resultado: sinal de emergência tem prioridade absoluta (alerta + socorro no topo); tópico sem artigo publicado não gera indicação; sempre existe trilha geral de fallback. |
| **Progresso**   | `/progresso`    | Retomar a leitura e ver o que já foi lido.                                                     | Lista de artigos, botões, estado vazio                                             | Vazio: explica que o progresso aparece ao marcar artigos como lidos. Com dados: "Continuar lendo" e artigos lidos. "Apagar meus dados" com confirmação. Tudo no aparelho, nada em nuvem.                                                                                                                                                                                                                                                                                                                                                                  |
| **Ajuda**       | `/ajuda`        | Dar ajuda imediata: canais, primeiros passos e artigo de socorro.                              | `AlertaEmergencia`, lista de canais, botões, fonte e data de revisão               | Sempre acessível na barra lateral, sem depender de respostas. Conteúdo vem do global `Ajuda` no CMS (editável por staff). Redirecionamento legado `/emergencia` → `/ajuda`. Nunca pede login nem dados pessoais.                                                                                                                                                                                                                                                                                                                                          |
| **Privacidade** | `/privacidade`  | Explicar em linguagem simples o que fica no aparelho, o que nunca é enviado e como apagar.     | Texto editorial, blocos "Saiba mais"/"Atenção", botão destrutivo com confirmação   | Com dados salvos ou sem dados. "Apagar meus dados" remove respostas e progresso do `localStorage` e confirma o resultado. Se o armazenamento estiver indisponível, avisa que a sessão funciona sem salvar.                                                                                                                                                                                                                                                                                                                                                |

Estados globais:

- **Carregando:** páginas públicas usam renderização no servidor; quando houver dado local, o primeiro quadro mostra estado neutro sem piscar conteúdo incorreto.
- **Vazio:** todo estado vazio tem explicação e próximo passo (nunca só "nada encontrado").
- **Erro:** falha de banco ou CMS cai no fallback seguro já existente; 404 explica que o capítulo pode ter sido movido ou ainda não foi publicado, sem expor rascunhos.
- **Sem `localStorage`:** o Raio-X e o progresso continuam funcionando em memória naquela sessão, com aviso claro de que nada será salvo.
- **Sem rede:** dados pessoais e ações locais não dependem de rede; leitura de capítulos e catálogo avisam quando não for possível buscar conteúdo novo.
- **Emergência:** qualquer sinal de emergência tem prioridade visual sobre o restante, com ícone, rótulo, texto e canais oficiais.

Navegação: barra lateral com os quatro grupos aprovados (BEM-VINDO, RAIO-X financeiro; seu MANUAL, todos os ARTIGOS, canais de AJUDA; SOBRE o projeto, DÚVIDAS frequentes; CONFIGURAÇÕES) e, quando há sessão staff, o grupo `ADMIN`; sempre com **canais de AJUDA** a um toque; no mobile, cabeçalho de 64 px com botão de menu só com ícone e gaveta com botão X. Sem rodapé (sem “Voltar ao laboratório”); o aviso educativo aparece no conteúdo da home e das telas.

Telas de apoio (públicas na raiz; Sobre e Dúvidas vêm do CMS, Ajuda é o global `Ajuda`):

| Tela                   | Rota pública     | Objetivo                                                                                                 |
| ---------------------- | ---------------- | -------------------------------------------------------------------------------------------------------- |
| **Ajuda/Emergência**   | `/ajuda`         | Canais de emergência, primeiros passos, lembretes e artigo de socorro (global `Ajuda`).                  |
| **Sobre o projeto**    | `/sobre`         | Explicar o que é o Manual do BEM, princípios e aviso educativo (global `Sobre`).                         |
| **Dúvidas frequentes** | `/duvidas`       | FAQ acessível em `<details>/<summary>` sobre Raio-X, privacidade, gratuidade e ajuda (global `Duvidas`). |
| **Configurações**      | `/configuracoes` | Aparência fixa (tema claro monocromático, sem alternância), dados do aparelho e apagar.                  |

## 9. Inventário de ferramentas do MVP

| Ferramenta               | O que faz                                                                                     | Onde os dados ficam                           | Fase     |
| ------------------------ | --------------------------------------------------------------------------------------------- | --------------------------------------------- | -------- |
| **Raio-X progressivo**   | Perguntas em etapas montam o perfil e acionam o motor puro de recomendação.                   | Somente no aparelho, após consentimento       | 3 (demo) |
| **Manual pessoal**       | Ordena prioridades: sobrevivência e direitos antes de poupança e investimento.                | Somente no aparelho                           | 3 (demo) |
| **Catálogo/manual**      | Lista artigos publicados por eixo e tópico.                                                   | CMS público (`Artigos`)                       | 3–4      |
| **Leitura de artigo**    | Blocos de conteúdo, "Faça agora", "Atenção", "Saiba mais", fontes oficiais e data de revisão. | CMS público (`Artigos`)                       | 3–4      |
| **Progresso de leitura** | Marca artigos lidos e o último ponto de leitura.                                              | Somente no aparelho                           | 3 (demo) |
| **Ajuda/Emergência**     | Canais, primeiros passos e artigo de socorro, sempre a um toque.                              | CMS público (global `Ajuda`)                  | 3–4      |
| **Privacidade e apagar** | Explica o armazenamento local e permite apagar respostas e progresso.                         | Somente no aparelho                           | 3 (demo) |
| **Verificação visual**   | Screenshots 360 px/desktop, foco e teclado antes de promover telas.                           | Evidência de revisão (não versionada no repo) | 2–6      |

Fica **explicitamente fora do MVP**:

- Login, conta, sincronização entre aparelhos, nuvem e multi-dispositivo.
- Busca textual, filtros avançados e recomendações por popularidade.
- Comentários, fórum, comunidade e compartilhamento social.
- Simuladores ou calculadoras de investimento, rastreador de gastos, metas financeiras, gamificação, notificações e streaks.
- Chatbot, IA generativa, diagnóstico ou conselho financeiro personalizado.
- Pagamentos, assinaturas, anúncios, analytics individual, cookies de rastreio e pixels de terceiros.
- Exportação em PDF, impressão dedicada, PWA/offline completo e app nativo.
- Tema escuro, alternância de tema e múltiplos idiomas.
- Operação completa de CMS (tópicos, Lexical, rascunhos/versões, preview, revalidação por slug) antes da Fase 5.
- Storybook, biblioteca de UI pesada ou primitivas headless sem necessidade real.

Critério para incluir algo novo: resolve uma dor concreta da jornada de sobrevivência e direitos, funciona sem login e sem enviar dados pessoais ao servidor, e é aprovado e registrado neste documento.

## 10. Fluxo de verificação visual e guardrails do laboratório

Rotina para cada alteração visual (Fases 2–3; na Fase 6 o Playwright assume a regressão visual):

1. Rodar `npm run dev` e abrir `http://localhost:3000/` (redireciona para `/bem-vindo` ou `/manual` conforme o perfil salvo no aparelho) e as demais rotas públicas; para a vitrine, abrir `http://localhost:3000/admin/laboratorio` como admin (sem login → `/admin/login`; editor → 404, inclusive em produção). `/laboratorio` apenas redireciona para `/admin/laboratorio`. Para o painel, revisar `/admin/painel`, `/admin/conteudo`, `/admin/laboratorio`, `/admin/usuarios`, `/admin/instrucoes` e `/admin/sair` (login, dashboard, lista e formulário) nos mesmos tamanhos.
2. Capturar screenshots de página inteira em **360 × 800 px** (mínimo mobile) e **1280 × 900 px** (desktop); 390 × 844 px é opcional. Anexar à issue/PR ou mostrar ao mantenedor — não commitar imagens no repositório.
3. Conferir no mínimo: tema claro monocromático em todas as telas (sem resquício de cor, curva grande ou sombra); sem rolagem horizontal em 360 px; texto de leitura em 16–18 px; alvos de toque ≥ 44 px; contraste WCAG AA (pares da v4 entre 7,1:1 e 19,8:1); barra lateral no desktop com item ativo correto e gaveta acessível no mobile; hierarquia com um único `h1`; foco visível; estados vazio, erro, carregando, desabilitado e selecionado; `prefers-reduced-motion`.
4. Passe de teclado: `Tab` pelo link "Pular para o conteúdo", barra lateral, botões e campos; no mobile, abrir a gaveta pelo botão de menu (só ícone, rótulo acessível), percorrer os links, fechar com `Esc`, pelo botão X e com clique no backdrop, e confirmar o retorno do foco ao botão; `Enter`/`Espaço` acionam; setas mudam rádio; foco não fica preso nem invisível.
5. Conferir o console: sem erros de aplicação. Avisos de fallback do banco em ambiente local sem banco são esperados e documentados.
6. Mostrar as evidências ao mantenedor. Só depois de aprovado o visual é promovido para as rotas reais; a decisão ou ajuste fica registrado neste documento.
7. Antes de fechar a tarefa: `npm run lint`, `npm run typecheck`, `npm test` e `npm run build`; e confirmar que `src/conteudo-demo/` só é importado em `src/` por `src/components/admin/LaboratorioAdmin.tsx` (origem do seed fica em `scripts/semear-conteudo.ts`).

Guardrails do laboratório:

- Também em produção, a view `/admin/laboratorio` exige papel `admin`: sem login → `/admin/login`; editor → `notFound()`; `/laboratorio` apenas redireciona com `noindex/nofollow`; fora da navegação pública, do sitemap e do robots.
- Dados fictícios vivem em `src/conteudo-demo/` e, em `src/`, são importados apenas por `src/components/admin/LaboratorioAdmin.tsx`; o seed `scripts/semear-conteudo.ts` os usa como origem fora de `src/`. Nunca em queries, cache, metadados ou módulos puros.
- Emergência fictícia do laboratório sempre marcada como demonstração; nunca usar como orientação real.
- Nenhuma resposta de Raio-X, progresso ou dado pessoal sai do aparelho, nem no laboratório.
- Vitest cobre lógica pura, conteúdo do CMS, isolamento e guardas de view; testes de navegador entram na Fase 6.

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

Registrada na v4 (revisão do mantenedor, **aguardando validação visual**):

- **Substituição da “Caderno noturno” pela “Monocromo claro”:** tema claro fixo (sem modo escuro nem alternância; `color-scheme: light` e `theme-color #ffffff`), paleta do branco ao preto com zero cor.
- **Janelas pontiagudas e minimalismo:** raios 0 em todos os tokens, remoção da sombra de cartão, superfícies planas com borda fina.
- **Emergência e atenção sem cor:** emergência em bloco invertido preto/branco com borda grossa, ícone e rótulo; atenção com borda esquerda preta grossa, ícone e fundo cinza-claro.
- **Barra lateral de navegação:** 4 grupos e 8 itens conforme pedido do mantenedor; no mobile vira gaveta em `<dialog>` aberta pelo botão de menu só com ícone (44×44), com marca sem subtítulo e botão X 44×44 na gaveta.
- **Telas de apoio:** Sobre o projeto, Dúvidas frequentes e Configurações criadas na Fase 3 e promovidas para as rotas públicas `/sobre`, `/duvidas` e `/configuracoes`; `ConfiguracoesJornada` reutiliza `ApagarDadosJornada` (também usado em Privacidade).

Ajustes de identidade após a revisão do mantenedor continuam abertos e devem ser registrados aqui antes da Fase 3.

Registrado na Fase 3 (jornada adaptativa, **promovida às rotas públicas na revisão v5**):

- **Decisão de adaptação:** o perfil do leitor decide **quais capítulos são recomendados e em que ordem** (motor puro no navegador, regras R0–R8, sempre com motivo visível) e, dentro do capítulo, o texto tem **blocos gerais + blocos condicionais** marcados com `para` (condições derivadas do perfil), filtrados no navegador. Sem perfil, aparecem só blocos gerais e convite ao Raio-X.
- **Mapa em fluxograma:** `docs/FLUXO-ADAPTATIVO.md` passa a ser a fonte de verdade de necessidades (N01–N28), perguntas, condições, regras e contrato das telas, complementando o mapa visual desta seção.
- **Telas navegáveis:** as 8 telas da seção 8 e as 3 de apoio estão implementadas nas rotas públicas da raiz via route group `src/app/(frontend)/(jornada)/`, com dados fictícios de demonstração: Início (`/`), Manual (`/manual`), Capítulo (`/capitulos/[slug]`), Raio-X (`/raio-x`), Meu manual (`/meu-manual`), Progresso (`/progresso`), Emergência (`/emergencia`), Privacidade (`/privacidade`), Sobre (`/sobre`), Dúvidas (`/duvidas`) e Configurações (`/configuracoes`). A página mínima da Fase 1 foi excluída. A vitrine `/laboratorio` ficou restrita a admin e mantém links para as telas.
- **Dados só no aparelho:** consentimento em duas opções antes de gravar (`manual-do-bem:estado` v1); "Continuar sem salvar" mantém perfil e progresso em memória na sessão; "Apagar meus dados" remove tudo; sem `localStorage`, aviso claro e fluxo continua.
- **Verificação manual realizada (Fase 3):** percorridas as telas em 360 px e 1280 px com dois perfis distintos (com e sem emergência), sem perfil, sem salvar, sem `localStorage` e depois de apagar dados; nenhuma resposta do Raio-X em requisições ou URL; console limpo exceto pelo aviso esperado de fallback do banco ausente em desenvolvimento.
- **Painel `/admin` (v5):** reconstruído no design do site (tema claro monocromático, marca “B”, dashboard com cartões, login com boas-vindas e **a mesma barra lateral da home**: grupos públicos preservados + seção ADMIN com item ativo, gaveta mobile e atalho Laboratório logo abaixo de Mídias, só para admin). A tipografia do painel foi alinhada à da home (raiz 16 px, corpo 16 px/1,65, títulos serifados em px).
- **Sidebar do site (v5):** grupo `ADMIN` no fim da barra lateral (desktop e gaveta mobile) só com sessão staff: admin vê Painel admin, Mídias, Laboratório, Configurações do site, Usuários e Sair; editor vê Painel admin e Sair.
- **v6 (Fase 4 entregue):** rotas públicas por rótulo com redirector em `/`; `Artigos` + globais `Ajuda`/`Sobre`/`Duvidas` no CMS com seed idempotente; `/admin/painel`, `/conteudo`, `/laboratorio`, `/usuarios`, `/instrucoes` e `/sair`; `Configurações do site` oculta e fora da navegação/metadados; Laboratório em `/admin/laboratorio`, sem guarda `APP_ENV`; dados fictícios restritos a `LaboratorioAdmin.tsx`/seed.
- **v7 (revisão visual e painel em português):** cabeçalho mobile de 64 px com botão de menu só por ícone 44×44, botão X 44×44 na gaveta, marca sem subtítulo “Brasileiro Emergente”, cabeçalho que recolhe ao rolar para baixo; `ShellPagina` sem rodapé e largura `max-w-5xl`/`max-w-6xl`; `InicioJornada` com chamadas “Personalize seu Manual do Bem” / “Veja todos os artigos”; painel com i18n `pt` (rótulos nativos em português), cartões `CONTEÚDOS`, `LABORATÓRIO`, `USUÁRIOS` e `INSTRUÇÕES`, atalho de conta 44×44 e view `/admin/usuarios/account`; CSS do admin com `.collapsible__toggle` transparente (sem rótulo “Alternar bloco”), inputs internos de select/título fora dos estilos genéricos, metadados/título mobile sem corte e grade mobile `auto minmax(0,1fr)`.
- **Continua fora (Fase 5 em diante):** rascunhos/versões, Lexical, preview autenticado, tópicos sincronizados, `PaginaEmergencia` no CMS, revalidação por slug e canais reais de emergência revisados no painel.
