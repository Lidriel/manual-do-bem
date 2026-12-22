# AGENTS.md — Manual do BEM

Este arquivo é a fonte de verdade para qualquer agente de IA e para pessoas desenvolvedoras do repositório. Leia antes de alterar código, schema, documentação ou configuração.

## Visão do projeto

O **Manual do BEM** (Brasileiro Emergente) é um livro interativo e adaptativo de educação socioeconômica e financeira para brasileiros, no ar em `https://manualdobem.com.br`. O diferencial é o **Raio-X**: perguntas progressivas montam um manual pessoal, priorizando sobrevivência e direitos antes de poupança e investimento, e funcionam como escudo contra bets, juros abusivos e golpes.

A visão completa de produto está no `README.md` (seção "Documentação de produto"). O roteiro oficial das fases está em `docs/ROADMAP.md` e o estado dos ambientes em `docs/HANDOFF.md`. A página mínima da Fase 1 foi excluída. A **Fase 2 — Laboratório visual e ferramentas** virou a view administrativa `/admin/laboratorio` (somente admin, em qualquer ambiente, inclusive produção; `/laboratorio` redireciona para lá) e seu mapa de telas, inventário do MVP e fluxo de verificação estão em `docs/DIRECAO-VISUAL.md`. A **Fase 3 — Jornada adaptativa** foi promovida para as rotas públicas da raiz (route group `src/app/(frontend)/(jornada)/`) e, nesta entrega, os conteúdos passaram a vir do CMS: a raiz `/` decide no aparelho entre `/bem-vindo` (sem Raio-X) e `/manual` (com perfil); a navegação usa `/bem-vindo`, `/raio-x`, `/manual`, `/artigos`, `/artigos/[id]`, `/ajuda`, `/sobre`, `/duvidas` e `/configuracoes`. A navegação usa apenas a parte em maiúscula do rótulo como caminho. O fluxograma/contratos estão em `docs/FLUXO-ADAPTATIVO.md`. O painel `/admin` foi reconstruído no design monocromático claro do site e reaproveita a mesma barra lateral da home, com atalhos `PAINEL administrativo` (`/admin/painel`), `CONTEÚDOS adaptativos` (`/admin/conteudo`), `LABORATÓRIO` (`/admin/laboratorio`), `painel de USUÁRIOS` (`/admin/usuarios`), `INSTRUÇÕES administrativas` (`/admin/instrucoes`) e `SAIR` (`/admin/sair`), e fontes de 16 px iguais às da home. Os 18 artigos e as telas de apoio (Ajuda/Emergência, Sobre e Dúvidas) vivem no CMS (`Artigos`, `Ajuda`, `Sobre`, `Duvidas`), editáveis no painel, com autoria de Lidriel e ID numérico público (`/artigos/1`, `/artigos/2`…). O que ainda não existe está descrito em `docs/ROADMAP.md`.

## Stack e versões

- Next.js **16.5.3** (App Router, `cacheComponents: true`, `partialPrefetching: true`), React 19, TypeScript estrito.
- Tailwind CSS 4 (via `@tailwindcss/turbopack`).
- Payload CMS **3** (`@payloadcms/next`, `@payloadcms/db-postgres`, `@payloadcms/storage-vercel-blob`) em `/admin` e `/api`.
- Neon PostgreSQL (pooled em runtime, conexão direta em migrações) e Vercel Blob.
- Vitest, ESLint, Prettier, GitHub Actions e Vercel.
- Node **>= 24** (`.nvmrc` = 24; prefira Node 24 LTS).

> Este Next.js pode ter mudanças em relação ao que você conhece. Antes de escrever código, leia o guia relevante em `node_modules/next/dist/docs/`. Em especial: `revalidateTag` nesta versão exige **dois argumentos** (`revalidateTag(tag, { expire: 0 })`).

## Comandos

```bash
npm run dev                 # servidor de desenvolvimento (site + /admin)
npm run build               # build de produção
npm run lint                # ESLint
npm run typecheck           # TypeScript estrito (tsc --noEmit)
npm test                    # Vitest
npm run format              # Prettier (corrige)
npm run format:check        # Prettier (verifica)
npm run generate:types      # regenera src/payload-types.ts
npm run generate:importmap  # regenera src/app/(payload)/admin/importMap.js
npm run db:migrate:create -- <nome>  # cria migração (somente APP_ENV=dev)
npm run db:migrate          # aplica migrações pendentes
npm run db:migrate:status   # mostra status das migrações
npm run db:seed:conteudo    # semeia 18 artigos + Ajuda/Sobre/Dúvidas (idempotente; --forcar sobrescreve; --somente-se-vazio só cria artigos em coleção vazia)
```

Antes de considerar qualquer tarefa concluída, rode `npm run lint`, `npm run typecheck`, `npm test` e `npm run build` (o build pode rodar sem banco; as queries públicas têm fallback seguro).

## Regras invioláveis

### 1. Git e PR (obrigatória)

- **Nunca faça `git push` para `main` nem abra/mescle PRs automaticamente.**
- Trabalhe sempre em uma branch própria (ex.: `feat/fase-1-plataforma`) e faça commits locais limpos.
- O mantenedor revisa o diff, dá push, abre o PR e aprova manualmente depois que os validadores do GitHub Actions passarem. Não crie `git remote` nem tente publicar nada.
- Não commite arquivos `.env*`, credenciais, dumps ou dados pessoais. Só `.env.example` (sem valores) é versionado.

### 2. Privacidade e dados sensíveis

- Respostas do Raio-X e progresso do leitor ficam **somente no aparelho** (`localStorage` versionado, com consentimento explícito). Nunca enviar respostas ao servidor, ao Neon, a logs ou a analytics.
- Não gravar dados sensíveis (saúde, dívidas, apostas, benefícios, situação financeira) em banco, logs ou ferramentas de terceiros.
- Sem login de leitor e sem pixels/scripts de terceiros. Analytics, se houver, deve ser sem cookies e apenas agregado.
- Segredos somente em variáveis de ambiente. Nunca hardcode tokens, senhas ou segredos reais; `.env.example` sempre sem valores.

### 3. Revalidação de cache sem deploy

- Toda leitura pública passa por `src/lib/conteudo/queries.ts`, com `'use cache'`, `cacheTag(...)` e TTL de segurança de 5 minutos (`cacheLife({ stale: 300, revalidate: 300, expire: 600 })`).
- Hooks (`afterChange`/`afterDelete`) **nunca** chamam `revalidatePath`/`revalidateTag` diretamente. Chamam `revalidarConteudo('evento')` (`src/lib/revalidacao/revalidar.ts`), que faz `POST /revalidar` no próprio deployment com `REVALIDATE_SECRET`, timeout curto (~3 s) e erro apenas logado (nunca lança, nunca desfaz o salvamento).
- O endpoint fica em `src/app/revalidar/route.ts`, **fora de `/api`** (para não colidir com o catch-all do Payload) e não pode ser bloqueado por headers/middleware do `next.config.ts`.
- O endpoint aceita **apenas eventos conhecidos** (hoje `site`, `midia`, `artigos`, `ajuda`, `sobre` e `duvidas`; novos eventos entram no mapa fixo `src/lib/revalidacao/eventos.ts`). O corpo é validado com Zod estrito (`{ evento }` apenas); tags e paths vêm sempre de um mapa fixo do servidor — nunca aceite tags/paths/tags arbitrárias do cliente.
- O segredo é comparado com `segredoConfere` (`sha256` nos dois lados + `timingSafeEqual`), segura para tamanhos diferentes. Nunca logar o segredo.
- Use a assinatura do Next 16.5.3: `revalidateTag(tag, { expire: 0 })` junto com `revalidatePath(path, type?)`. `expire` deve ser maior que `revalidate` na configuração de cache.
- Eventos atuais: `site` → tag `site`, `revalidatePath('/', 'layout')`; `midia` → tag `midia`, `revalidatePath('/')`; `artigos`, `ajuda`, `sobre` e `duvidas` → tag com o próprio nome + `revalidatePath('/', 'layout')`.
- Mapa aprovado para as próximas fases (implementar junto com as coleções correspondentes):
  - Capítulo publicado/editado/despublicado/excluído/renomeado (Fase 5, quando houver rascunhos/versões) → tags `capitulos`, `capitulo:<slug>` (+ antigo) e paths `/`, `/manual`, `/artigos`, `/artigos/<id>` (+ antigo).
  - `PaginaEmergencia` (Fase 5) → tag `emergencia` e paths `/ajuda`, `/`, `/manual`.
  - Tópico → tags `topicos`, `capitulos` e catálogos.
- Rascunho salvo **não** revalida. Na Fase 5, com versões, revalidar somente quando `doc._status === 'published' || previousDoc?._status === 'published'`; exclusão só revalida se o documento era publicado. Hoje `Artigos` usa o checkbox `publicado`: só revalida quando o documento atual ou anterior estava publicado; `Ajuda`, `Sobre` e `Duvidas` revalidam ao salvar. `context.skipRevalidate` desliga a revalidação em seeds/cargas.

### 4. Migrações e Neon

- `push: false` **sempre** no `postgresAdapter`. O schema muda apenas por migrações versionadas em `src/migrations`, criadas com `payload migrate:create` (via `npm run db:migrate:create`), revisadas e commitadas.
- Nunca editar uma migração já aplicada. Mudanças destrutivas em dois deploys: **expandir → contrair** (manter compatibilidade com a versão anterior).
- Branches Neon: `prod` (Vercel Production), `preview` (Vercel Preview) e `dev` (local). CI usa banco efêmero/serviço de teste, nunca produção.
- `DATABASE_URL` (pooled) é o runtime; `DATABASE_URL_DIRECT` (sem pool) é usado só por migrações/scripts (`scripts/db-migrate.mjs`).
- Migrações rodam localmente contra `dev`; no `vercel-build` (antes do `next build`) para preview/produção com guarda `APP_ENV` × `VERCEL_ENV` (`scripts/ambiente-migracao.mjs`); falhou a migração, falhou o deploy e a versão anterior continua. Snapshot/branch antes de migração destrutiva.
- Depois das migrações, o `vercel-build` roda `tsx scripts/semear-conteudo.ts --somente-se-vazio`: cria os 18 artigos e as telas de apoio apenas quando a coleção `Artigos` está vazia (e preenche globais vazias), preservando edições/exclusões em deploys seguintes, sempre com `context.skipRevalidate`.
- A branch Neon `preview` é compartilhada por enquanto (projeto solo). Se houver concorrência entre previews, use a contingência do README (branch por preview ou mover migrações para fora do build).
- Sempre rode `npm run generate:types` e `npm run generate:importmap` após mudar coleções, globais ou campos; commite `src/payload-types.ts` e `importMap.js`.

### 5. Rascunhos e pré-visualização (regras para a Fase 5 em diante)

- Leitura pública sempre com `draft: false`, `overrideAccess: false` e somente conteúdo publicado (`_status = published` quando houver rascunhos/versões; na Fase 4, o campo `publicado` do CMS mínimo). Só isso entra em cache, `generateStaticParams`, sitemap e metadados.
- Pré-visualização (`/preview?slug=...`) só habilita Draft Mode após `payload.auth({ headers })` confirmar sessão staff; caso contrário, 404. A página só consulta rascunho se `draftMode().isEnabled` **e** a sessão staff for reconfirmada no servidor, com `draft: true`, `overrideAccess: false`, `user`, sem cache, `no-store` e `noindex`. `/preview/sair` desabilita.
- Nunca confiar apenas no cookie de Draft Mode ou em segredo de URL. Versões (`readVersions`) só para staff.

### 6. Raio-X e tópicos

- `docs/FLUXO-ADAPTATIVO.md` é o mapa-fluxograma da jornada adaptativa (perguntas, 38 condições derivadas, catálogo N01–N28, regras R0–R8, contrato das 8 telas). Mudou regra, pergunta, tópico ou tela? Atualize o documento junto.
- `src/lib/raio-x/topicos.ts` (criado na Fase 3) é **100% puro**: sem `fs`, sem `payload`, sem variáveis de ambiente. É a única fonte dos slugs (`TOPICOS as const` + tipo `TopicoSlug`, 28 tópicos com eixo; N26–N28 são horizonte 5 pós-MVP).
- Os módulos `src/lib/raio-x/` (`perfil.ts`, `perguntas.ts`, `motor.ts`, `armazenamento.ts`) e `src/lib/progresso/progresso.ts` são **puros e sem rede**: sem `fs`, `payload`, `process.env` ou `fetch`. O servidor entrega só o catálogo público de capítulos publicados; o perfil é combinado com o catálogo no navegador.
- **Perfil e condições:** `Perfil` tem campos opcionais validados por `VALORES_POR_CAMPO`; `normalizarPerfil` descarta valores inválidos. Regras e blocos nunca leem respostas cruas: leem as 38 condições derivadas de `condicoesDoPerfil` (`CONDICOES`), na ordem canônica. Só entra pergunta que ativa ao menos uma condição ou recomendação (teste automatizado).
- **Motor:** `recomendar(perfil, catalogo)` devolve `{ alertas, prioridades, trilha, motivos }`, é determinístico e não muta entradas. As regras são avaliadas na ordem fixa `R0 → R8`; tópico repetido aparece uma vez; dois tópicos que apontam para o mesmo capítulo geram **um** cartão com os motivos unidos; a trilha geral é deduplicada por capítulo. Todo item traz motivo legível ("Por que aparece para você"). Tópico sem capítulo publicado não gera indicação; slug desconhecido no catálogo é ignorado; perfil vazio devolve só a trilha geral.
- **Blocos condicionais:** todo `BlocoConteudo` (`src/lib/conteudo/tipos.ts`) aceita `para?: CondicaoPerfil[]`. Sem `para` é bloco geral (aparece sempre); com `para`, aparece se **qualquer** condição listada estiver ativa (OU lógico). `filtrarBlocosPorPerfil` é pura e roda no cliente; sem perfil, só blocos gerais + convite ao Raio-X; blocos ativos ganham o selo "Para você" em `LeituraCapituloJornada`. Na vitrine do laboratório (sem prop `condicoesAtivas`), `LeituraCapitulo` continua exibindo todos os blocos.
- **Armazenamento:** chave `manual-do-bem:estado`, versão 1 (`{ versao, consentimento, perfil, progresso, atualizadoEm }`). Grava só com consentimento explícito; "Continuar sem salvar" mantém perfil e progresso em memória na sessão (contexto `SessaoJornadaProvider`); falha ou ausência de `localStorage` nunca lança e é avisada na tela; "Apagar meus dados" remove tudo. Nunca colocar respostas em URL, query, cookie, requisição, log ou analytics.
- Qualquer sinal de emergência tem prioridade absoluta (alerta com canais oficiais + capítulo de socorro no topo), independente das demais respostas; o alerta não depende de o catálogo ter capítulo de socorro.
- Na Fase 5, no CMS, `Topicos.slug` é imutável e não se cria/apaga tópico pelo admin; apenas nome/descrição são editáveis, sincronizados por script idempotente. Teste de contrato compara o banco com `TOPICOS`. Na Fase 4, os tópicos ainda são só a lista canônica pura usada como seleção múltipla no campo `topicos` de `Artigos`, e os blocos têm `para` como seleção múltipla de condições no painel. A edição adaptativa com trechos variáveis por tags do leitor é evolução futura: hoje os blocos condicionais usam `para` e o motor continua puro no navegador.

### 7. Conteúdo, tom e direitos

- Todo conteúdo educativo precisa de fontes oficiais e data de revisão visíveis.
- Sem promessas de enriquecimento, sem julgamento moral, tom respeitoso e acolhedor.
- O site deixa claro que é conteúdo educativo e não substitui CRAS, Defensoria, Procon, serviços de saúde ou emergência.
- A pessoa escritora não é técnica: o painel `/admin` deve ser simples e bonito; ela não deve precisar de GitHub, terminal ou código.

### 8. Interface e acessibilidade

- **Mobile-first** a partir de 360 px, coluna de leitura única, **tema claro monocromático como padrão** (do branco ao preto, zero cor, sem modo escuro nem alternância de tema; `color-scheme: light`, `theme-color` branco). Janelas pontiagudas (`--radius-cartao` e `--radius-controle` em 0), sem sombras, superfícies planas com borda fina. Emergência usa bloco invertido preto/branco com borda grossa, ícone e rótulo; atenção usa borda preta grossa, ícone e fundo cinza-claro — nunca depender de cor.
- Navegação principal em **barra lateral** (`src/components/estrutura/BarraLateral.tsx`, via `ShellPagina` com `secoesNavegacao`; dados em `src/lib/jornada/navegacao.ts`): grupos `BEM-VINDO` · `RAIO-X financeiro` / `seu MANUAL` · `todos os ARTIGOS` · `canais de AJUDA` / `SOBRE o projeto` · `DÚVIDAS frequentes` / `CONFIGURAÇÕES`; item ativo por `usePathname()` com `aria-current="page"`; no mobile vira barra superior de 64 px com botão de menu só com ícone (44×44, `aria-expanded`, `aria-controls`, `aria-label` dinâmico), marca sem subtítulo (apenas quadrado “B” + “Manual do BEM”) e gaveta em `<dialog>` com botão X 44×44 (foco preso, `Esc`, backdrop, foco de volta ao botão); o cabeçalho se recolhe ao rolar para baixo e reaparece ao rolar para cima. A mesma `BarraLateral` e o mesmo `src/styles/barra-lateral.css` (classes `.bl-*`, tamanhos em px) são usados no site público e em `/admin`, então a sidebar e a marca são idênticas nos dois contextos.
- Tokens em `src/styles/globals.css` (`@theme`); contrastes WCAG AA, alvos de toque ≥ 44 px, texto base 16–18 px, foco visível e navegação por teclado.
- Fontes do sistema; ícones SVG inline; imagens otimizadas com `next/image`. A mídia pública vai direto do Vercel Blob público (`disablePayloadAccessControl: true` em `Midia`) e URLs absolutas do próprio site (`SITE_URL`/`VERCEL_URL`) são normalizadas para caminho relativo por `src/lib/conteudo/urls.ts` (o `next/image` só aceita caminhos relativos em `localPatterns`).
- **`alt` é obrigatório em toda mídia**; não é possível enviar imagem sem texto alternativo, nem pelo painel nem pela API.
- Conteúdo escaneável: parágrafos curtos, listas, blocos de ação.
- **Barra lateral com seção ADMIN:** quando há sessão staff, `SecaoAdminSidebar` (servidor) + `SecaoAdminNav` (cliente) aparecem no fim da `BarraLateral` (desktop e gaveta mobile) com os atalhos de `itensAdminPorPapel` (`src/lib/admin/navegacao.ts`): admin vê `PAINEL administrativo`, `CONTEÚDOS adaptativos`, `LABORATÓRIO de design`, `painel de USUÁRIOS`, `INSTRUÇÕES administrativas` e `SAIR`; editor vê apenas `PAINEL administrativo` e `SAIR`; sem sessão, nada aparece. `SAIR` usa o mesmo estilo dos demais itens (sem `bl-logout-label`). A leitura de sessão fica em `src/lib/auth/sessao.ts` (`obterUsuarioAtual` via `payload.auth`, sem lançar em falha de banco) e o bloco é renderizado dentro de `<Suspense fallback={null}>` para não bloquear o shell público.
- **Jornada pública e CMS (Fases 3–4):** as telas da jornada vivem nas rotas públicas na raiz via route group `src/app/(frontend)/(jornada)/` (layout com `SessaoJornadaProvider` + `ShellPagina`), listadas em `src/lib/jornada/rotas.ts`: `/` (redireciona no cliente para `/bem-vindo` sem perfil ou `/manual` com perfil), `/bem-vindo`, `/manual`, `/artigos`, `/artigos/[id]`, `/raio-x`, `/progresso`, `/ajuda`, `/privacidade`, `/sobre`, `/duvidas`, `/configuracoes`. Redirecionamentos de compatibilidade: `/meu-manual` → `/manual`, `/emergencia` → `/ajuda`, `/capitulos/[slug]` → `/artigos/{id}` (pelo slug interno) ou 404, `/laboratorio` → `/admin/laboratorio`. O conteúdo vem das queries cacheadas de `src/lib/conteudo/queries.ts` (artigos por ID/slug, Ajuda, Sobre e Dúvidas) com fallback seguro; o catálogo público passa pelo motor puro no navegador. Conteúdo fictício de `src/conteudo-demo/` fica restrito à vitrine do laboratório em `src/` (`src/components/admin/LaboratorioAdmin.tsx`, verificado por teste estático) e à origem da semeadura em `scripts/semear-conteudo.ts`; nunca em queries, cache, metadados ou módulos puros (`lib/raio-x`, `lib/progresso`). O laboratório agora é a view `/admin/laboratorio`, **apenas para admin**, sem depender de `APP_ENV` e funcionando também em produção; `/laboratorio` só redireciona. A antiga página inicial da Fase 1 (`page.tsx` antigo) foi excluída.
- **Visual antes de infraestrutura:** decisões visuais, tom e ferramentas do MVP ficam em `docs/DIRECAO-VISUAL.md` (Fase 2). Não adiantar preview, rascunhos/versões ou tópicos no CMS antes da fase indicada em `docs/ROADMAP.md`. A edição adaptativa com partes variáveis por tags do leitor não é implementada agora.

### 9. Acesso e segurança

- Coleção `Usuarios`: papéis `admin` e `editor`, **sem cadastro público**. Só existe criação do primeiro admin quando não há nenhum usuário; depois, apenas admin cria/edita/exclui usuários. Editor só vê o próprio usuário e não altera `papel`.
- Helpers de acesso ficam em `src/lib/acesso.ts` e devem ser reutilizados (não duplicar regras nas coleções).
- `Midia`: leitura pública; escrita apenas para staff. `Artigos`: leitura pública somente com `publicado = true`, escrita apenas para staff; campos `titulo`, `slug` interno único e somente leitura (gerado no `beforeValidate`), `publicado`, `autor` (padrão `Lidriel`), `resumo`, `eixo`, `tempoLeituraMinutos`, `revisadoEm`, `topicos` (opções de `TOPICOS`), `fontes` (mínimo uma) e `blocos` (`paragrafo`, `facaAgora`, `atencao`, `saibaMais`, cada um com `para` opcional). O ID numérico nativo do Payload é o link público `/artigos/{id}`; o `slug` preserva progresso local, motor e links antigos. Globais `Ajuda`, `Sobre` e `Duvidas`: leitura pública, edição por staff, hooks de revalidação. `ConfiguracoesSite` segue no schema apenas para compatibilidade, com `admin.hidden: true`; saiu do menu, dos cartões e dos metadados e será removido fisicamente em um segundo deploy (expandir → contrair).
- Uploads só de imagens (`jpeg`, `png`, `webp`, `avif`), sem SVG. Variantes finais: `miniatura` (320), `cartao` (640), `capa` (1200), geradas em WebP.
- Headers de segurança em `next.config.ts` não podem bloquear `/revalidar`.
- Payload: `telemetry: false` e `admin.theme: 'light'`.
- **Painel `/admin` no design do site:** `admin.components` em `src/payload.config.ts` aponta para `src/components/admin/` — `NavAdmin.tsx` (servidor; renderiza a **mesma** `BarraLateral` do site com `SECOES_NAVEGACAO_JORNADA` preservadas, marca levando a `/admin` e `SecaoAdminNav` com `itensAdminPorPapel` — admin vê os seis atalhos da seção ADMIN; editor vê `PAINEL administrativo` e `SAIR`), `DashboardAdmin.tsx` (tela inicial com cartões `CONTEÚDOS`, `LABORATÓRIO`, `USUÁRIOS` e `INSTRUÇÕES`, sem `Mídias` nem `Configurações do site`), `LoginAdmin.tsx` (`beforeLogin`), `MarcaAdmin.tsx` (`graphics.Icon`/`graphics.Logo` com a marca “B” + “Manual do BEM”), `AtalhoContaAdmin.tsx` (`beforeList` de `Usuarios`, atalho 44×44 para a conta), e as views das rotas amigáveis em `admin.components.views`: `painel` (`PainelAdminView`, `/admin/painel`), `conteudo` (`ConteudoAdminView`, `/admin/conteudo`, lista da coleção `Artigos` + atalhos para Ajuda/Sobre/Dúvidas/Mídias), `laboratorio` (`LaboratorioAdminView`, `/admin/laboratorio`, somente admin, qualquer ambiente), `usuarios` (`UsuariosAdminView`, `/admin/usuarios`, somente admin), `instrucoes` (`InstrucoesAdmin`, `/admin/instrucoes`, somente admin), `conta` (`ContaAdminView`, `/admin/usuarios/account`, `AccountView` do Payload com acesso staff) e a rota nativa de logout movida para `/admin/sair` (`admin.routes.logout = '/sair'`). O painel usa i18n em português (`pt` de `@payloadcms/translations/languages/pt`, fallback `pt`) para os rótulos nativos (ex.: `Criar Novo`, `Salvar`, `Sem título`, `Última modificação`). Views customizadas conferem sessão/papel no servidor com `garantirAcessoViewAdmin` (`src/lib/admin/acesso-view.ts` + `decidirAcessoViewAdmin`): sem sessão → `/admin/login`; papel insuficiente → `notFound()`. `ConteudoAdminView` aceita staff (admin/editor); as demais restritas exigem admin. Os grupos do Payload não substituem mais a navegação pública: a sidebar é a mesma do site em todas as rotas `/admin`, com item ativo por `usePathname()` e `aria-current="page"` e gaveta mobile em `<dialog>`. Estilos em `src/styles/payload-admin.css`, `src/styles/barra-lateral.css` e `src/styles/laboratorio-admin.css`, importados no layout admin/da view (o laboratório usa camadas explícitas `payload-default, payload, lab-base, theme, utilities` e reset escopado `.admin-laboratorio`). O Payload define raiz de 13 px; o admin força `html { font-size: 16px }`, `--base: 20px` e `--base-body-size: 16`, com títulos em px e corpo 16 px/1,65, para a tipografia ficar igual à da home. A grade do template usa 264 px + `minmax(0,1fr)` a partir de 1024 px; os togglers nativos do Payload ficam ocultos. No mobile, a grade tem `grid-template-rows: auto minmax(0,1fr)`, o cabeçalho do documento e os metadados quebram linha sem cortar o título, e o botão invisível `.collapsible__toggle` mantém `color: transparent` (o rótulo “Alternar bloco” não deve aparecer sobre as caixas editáveis); os estilos genéricos de campos não podem atingir `.rs__input` nem `.section-title__input` (selects e título de bloco nativos). Alterou componentes admin? Rode `npm run generate:importmap` e commite `importMap.js`. Não reintroduzir cores, cantos arredondados ou sombras no admin.

### 10. Documentação viva

- Toda mudança de arquitetura, schema, regra ou fluxo atualiza `README.md`, este `AGENTS.md` e a skill correspondente em `.claude/skills/` no mesmo trabalho.
- Mantenha o `README.md` em português claro, com comandos copiáveis.

## Mapa do repositório

```text
src/
  app/
    (frontend)/            # layout público raiz
    (frontend)/(jornada)/  # jornada pública na raiz: / (redireciona), /bem-vindo, /manual, /artigos, /artigos/[id], /raio-x, /progresso, /ajuda, /privacidade, /sobre, /duvidas, /configuracoes + redirecionamentos legados + layout com SessaoJornadaProvider
    (frontend)/laboratorio/  # redireciona para /admin/laboratorio (noindex/nofollow)
    (payload)/             # /admin (redecorado pelo design do site), /api do Payload e GraphQL
    revalidar/route.ts     # POST /revalidar (fora de /api)
  components/              # kit: estrutura, ui, conteúdo, raio-x, jornada e admin
    admin/                 # NavAdmin, DashboardAdmin, LoginAdmin, MarcaAdmin, views (/painel, /conteudo, /laboratorio, /usuarios, /instrucoes, EstruturaViewAdmin) e LaboratorioAdmin
    estrutura/             # BarraLateral, ShellPagina, SecaoAdminSidebar, SecaoAdminNav
  conteudo-demo/           # dados fictícios: origem do seed e da vitrine do laboratório (teste estático)
  collections/             # Usuarios, Midia, Artigos
  globals/                 # ConfiguracoesSite (oculto), Ajuda, Sobre, Duvidas
  lib/
    acesso.ts              # helpers de acesso (admin/editor)
    admin/acesso-views.ts  # decisão pura de acesso às views admin (login/negado/permitido)
    admin/acesso-view.ts   # guarda de servidor das views admin (redirect/notFound)
    admin/navegacao.ts     # itens da seção ADMIN por papel (Painel, Conteúdos, Laboratório, Usuários, Instruções, Sair)
    auth/sessao.ts         # sessão staff no servidor (payload.auth, nunca lança)
    conteudo/queries.ts    # queries públicas com cache + tags + TTL
    conteudo/artigos.ts    # normalização pura de Artigos, Ajuda, Sobre e Dúvidas do CMS
    conteudo/tipos.ts      # tipos públicos de conteúdo (sem Payload) + para?: CondicaoPerfil[]
    conteudo/urls.ts       # normalização de URL de imagem para next/image
    jornada/navegacao.ts   # grupos da barra lateral e rodapé da jornada (site e admin)
    jornada/rotas.ts       # rotas públicas da jornada (raiz) + rotaInicial(temPerfil)
    progresso/progresso.ts # progresso de leitura no aparelho (puro)
    raio-x/                # puros: topicos, perfil, perguntas, motor, armazenamento
    revalidacao/           # eventos, segredo (timingSafeEqual), revalidarConteudo
  migrations/              # migrações versionadas do PostgreSQL
  styles/globals.css       # tokens Tailwind 4 e estilos base do site
  styles/barra-lateral.css # barra lateral compartilhada entre site e /admin (classes .bl-*, px)
  styles/payload-admin.css # redesign monocromático do /admin (importado após @payloadcms/next/css)
  styles/laboratorio-admin.css # estilos da vitrine dentro da view /admin/laboratorio
  payload.config.ts        # config do Payload (push: false, Blob, tema light, rotas/views e componentes admin)
  payload-types.ts         # tipos gerados (não editar à mão)
scripts/
  db-migrate.mjs           # wrapper de migrações (env, URL direta, guarda)
  ambiente-migracao.mjs    # guarda APP_ENV x VERCEL_ENV (função pura)
  semear-conteudo.ts       # seed idempotente: 18 artigos + Ajuda/Sobre/Dúvidas (--forcar sobrescreve)
tests/                     # testes Vitest (lógica pura, conteúdo do CMS, demo, isolamento, views admin e navegação)
docs/
  ROADMAP.md               # roteiro oficial das fases (vibe coding)
  HANDOFF.md               # estado atual, ambientes e como retomar
  DIRECAO-VISUAL.md        # direção visual, telas, ferramentas do MVP e verificação visual
  FLUXO-ADAPTATIVO.md      # fluxograma perfil → páginas/trechos, catálogo N01–N28, regras R0–R8
  GUIA-DE-CONTEUDO.md      # guia simples da pessoa escritora para o painel
.claude/skills/            # skills: conteudo-cms, raio-x, design-ui, publicar-verificar, fast-design
.vscode/                   # extensão recomendada e ajustes (Tailwind CSS IntelliSense)
.github/workflows/ci.yml   # lint, typecheck, test, build (Postgres de serviço)
```

## Skills disponíveis

- `.claude/skills/conteudo-cms/SKILL.md` — coleções, campos, blocos, mídia, tipos e migrações no Payload.
- `.claude/skills/raio-x/SKILL.md` — perfil, perguntas, tópicos, motor de regras e privacidade.
- `.claude/skills/design-ui/SKILL.md` — tokens, componentes mobile-first, tema claro monocromático, barra lateral e acessibilidade.
- `.claude/skills/publicar-verificar/SKILL.md` — checklist de deploy, migrações no Neon, variáveis na Vercel e verificação do preview.
- `.claude/skills/fast-design/SKILL.md` — modo de iteração rápida de layout/estética: ativado pela mensagem `ativar fast design`, sobe `npm run dev`, abre o Onlook com o projeto e só roda a suíte completa quando o mantenedor pedir `fecha essa etapa`.

Quando o usuário digitar **apenas** `ativar fast design`, carregue `.claude/skills/fast-design/SKILL.md` e siga o fluxo de ativação imediatamente; o restante da conversa fica em modo fast design até `fecha essa etapa`. Durante esse modo, cada mensagem é um ajuste rápido de layout/estética: editar direto, conferir no Onlook e não rodar `lint`/`typecheck`/`test`/`build` nem revisar o repositório a cada passo.

## Lembretes do Next.js

- O bloco "This is NOT the Next.js you know" e os avisos de upgrade emitidos por `next dev`/`next build` são gerados pelo `experimental.agentUpgrade` e re-adicionados pelo `next dev`; não os remova sem necessidade. Siga os avisos de upgrade respeitando decisões do mantenedor.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
