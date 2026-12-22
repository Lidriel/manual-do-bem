---
name: conteudo-cms
description: Usar ao alterar coleções, campos, blocos do editor, mídia, globais, tipos gerados ou migrações do Payload CMS do Manual do BEM.
---

# Skill: conteúdo e CMS (Payload 3 + Neon + Vercel Blob)

## Quando usar

Sempre que a tarefa envolver o painel `/admin`, coleções, globais, campos, blocos do editor, uploads de mídia, acesso de usuários, tipos gerados ou migrações de banco.

## Antes de começar

1. Leia `AGENTS.md` (regras invioláveis, seção 4 sobre migrações e seção 9 sobre acesso).
2. Confira `src/payload.config.ts`, `src/collections/`, `src/globals/`, `src/lib/acesso.ts`, `src/lib/revalidacao/eventos.ts`, `src/lib/admin/navegacao.ts` e `src/components/admin/`.
3. Se precisar de uma API do Payload, leia os tipos em `node_modules/payload/dist/` em vez de supor comportamento.

## Regras da casa

- `push: false` sempre. Nunca altere schema direto no banco nem remova `push: false`.
- Toda mudança de schema: editar config → `npm run generate:types` → `npm run generate:importmap` → `APP_ENV=dev npm run db:migrate:create -- <nome>` → revisar a migração → `npm run db:migrate` local → commitar migração + tipos + importMap.
- Nunca editar migração já aplicada. Mudança destrutiva em dois deploys (expandir → contrair).
- `Usuarios`: `admin` e `editor`, sem cadastro público; editor só vê o próprio usuário e não altera `papel`. Reutilize `acessoAdmin`, `acessoStaff`, `acessoPublico`, `negarAcesso`, `acessoLeituraUsuario`, `eAdmin`, `eStaff` de `src/lib/acesso.ts`.
- `Midia`: `alt` obrigatório (bloqueia upload sem alt), apenas imagens (`jpeg`, `png`, `webp`, `avif`, sem SVG), variantes finais `miniatura` (320), `cartao` (640), `capa` (1200) em WebP. Upload via Vercel Blob quando `BLOB_READ_WRITE_TOKEN` existir; senão, disco local `./midia`. Com o Blob ativo, `disablePayloadAccessControl: true` gera URLs públicas diretas do Blob (aceitas pelo `remotePatterns` do `next/image`); `normalizarUrlImagem` em `src/lib/conteudo/urls.ts` converte URLs absolutas do próprio site em caminho relativo `/api/midia/file/...` para o fallback local.
- `Artigos` (Fase 4): ID numérico nativo é o link público `/artigos/{id}`; `slug` interno único fica somente leitura (gerado no `beforeValidate`) e preserva progresso local, motor e redirecionamento `/capitulos/[slug]`. Campos: `titulo`, `resumo`, `autor` (padrão `Lidriel`), `eixo`, `topicos` (opções de `TOPICOS`), `tempoLeituraMinutos`, `revisadoEm`, `publicado`, `fontes` (mínimo uma) e `blocos` (`paragrafo`, `facaAgora`, `atencao`, `saibaMais`, cada um com `para` opcional como seleção múltipla de `CONDICOES`). Leitura pública só com `publicado = true`, escrita para staff (`acessoStaff`). Hook `afterChange`/`afterDelete` chama `revalidarConteudo('artigos')` somente quando o documento atual ou anterior estava publicado e respeita `context.skipRevalidate`.
- Globais `Ajuda`, `Sobre` e `Duvidas`: leitura pública, edição por staff, hooks chamam `revalidarConteudo('ajuda'|'sobre'|'duvidas')`. `Ajuda` é a fonte única dos canais usados nos alertas de emergência.
- `ConfiguracoesSite`: **oculto** (`admin.hidden: true`), fora do menu, dos cartões e dos metadados; segue no schema só para compatibilidade na estratégia expandir → contrair e será removido fisicamente num segundo deploy. Hooks ainda usam `revalidarConteudo('site')`.
- `Midia`: hooks usam `revalidarConteudo('midia')`; respeite `context.skipRevalidate`.
- Eventos atuais de `src/lib/revalidacao/eventos.ts`: `site`, `midia`, `artigos`, `ajuda`, `sobre`, `duvidas`. Nenhum hook chama `revalidateTag`/`revalidatePath` direto.
- Leitura pública futura (Fase 5: rascunhos/versões): `draft: false`, `overrideAccess: false`, `_status = published`. Rascunhos e preview só para staff — veja `AGENTS.md` seção 5.
- Seed: `npm run db:seed:conteudo` (idempotente; `--forcar` sobrescreve; `--somente-se-vazio` só cria artigos quando a coleção está vazia) transforma `src/conteudo-demo/` em 18 artigos + Ajuda/Sobre/Dúvidas, remove avisos de demonstração e preserva `example.org` até revisão. O `vercel-build` roda o seed com `--somente-se-vazio` depois das migrações, para popular preview/produção vazios sem recriar conteúdo apagado/editado. Dados fictícios em `src/` só podem ser importados por `src/components/admin/LaboratorioAdmin.tsx`; o seed em `scripts/semear-conteudo.ts` fica fora de `src/`.
- A pessoa escritora não é técnica: priorize campos claros, com `description` em português, agrupamento no admin e nada que exija código; o guia dela está em `docs/GUIA-DE-CONTEUDO.md` e também em `/admin/instrucoes`.

## Visual e navegação do painel `/admin` (reconstruído na v5)

- O painel segue o design monocromático claro do site: `admin.theme: 'light'` (sem modo escuro nem alternância), `telemetry: false`. Estilos em `src/styles/payload-admin.css`, importados em `src/app/(payload)/layout.tsx` **depois** de `@payloadcms/next/css` — as regras ficam sem `@layer` para vencer as camadas `payload-default`/`payload`; use os tokens do site, cantos retos, superfícies planas, foco preto e zero cor. Não reintroduza `rounded-*`, sombras ou cores semânticas coloridas (status/erro usam contraste, borda, ícone e texto).
- Componentes em `src/components/admin/` registrados em `src/payload.config.ts` (`admin.components`): `NavAdmin` (`@/components/admin/NavAdmin`, servidor; renderiza a **mesma `BarraLateral` do site** embrulhada em `.bl-nav-shell`, com `SECOES_NAVEGACAO_JORNADA` de `src/lib/jornada/navegacao.ts`, marca levando a `/admin` e `secaoAdmin={<SecaoAdminNav itens={itensAdminPorPapel(...)} />}` — não usa mais grupos do Payload nem `NavAdminClient`), `DashboardAdmin` (`views.dashboard.Component`), `LoginAdmin` (`beforeLogin`), `MarcaAdmin` (`graphics.Icon` com `exportName: 'IconeAdmin'` e `graphics.Logo`). A barra é a mesma em todas as rotas `/admin`: grupos públicos preservados, item ativo por `usePathname()`/`aria-current="page"` e gaveta mobile em `<dialog>`. Pedidos do mantenedor: não trocar a sidebar do admin por grupos do Payload.
- Views amigáveis em `admin.components.views` (cada view chama `garantirAcessoViewAdmin` de `src/lib/admin/acesso-view.ts` — sem sessão → `/admin/login`; papel insuficiente → `notFound()`; decisão pura em `src/lib/admin/acesso-views.ts`): `painel` (`PainelAdminView`, `/admin/painel`), `conteudo` (`ConteudoAdminView`, `/admin/conteudo`, lista `ListView` de `Artigos` + atalhos para Ajuda/Sobre/Dúvidas/Mídias; aceita staff), `laboratorio` (`LaboratorioAdminView`, `/admin/laboratorio`, somente admin em qualquer ambiente), `usuarios` (`UsuariosAdminView`, `/admin/usuarios`, somente admin), `instrucoes` (`InstrucoesAdmin`, `/admin/instrucoes`, somente admin), `conta` (`ContaAdminView`, `/admin/usuarios/account`, `AccountView` do Payload com acesso staff) e a rota nativa de logout em `admin.routes.logout = '/sair'` (`/admin/sair`). O painel usa i18n em português (`pt` de `@payloadcms/translations/languages/pt`, fallback `pt`) e mostra o atalho `AtalhoContaAdmin` (44×44) antes da lista de usuários. `src/app/(payload)/admin/[[...segments]]/page.tsx` sobrescreve `generateMetadata` para títulos amigáveis (`painel`, `conteudo`, `laboratorio`, `usuarios`, `instrucoes`, `sair`).
- `DashboardAdmin`: cartões `CONTEÚDOS`, `LABORATÓRIO`, `USUÁRIOS` e `INSTRUÇÕES`; sem `Mídias` nem `Configurações do site`.
- `NavAdmin` deve retornar **um único elemento raiz** (`.bl-nav-shell`), porque o template do Payload coloca o `Nav` como primeiro filho da grade `.template-default`; um fragmento quebraria as colunas 264 px + conteúdo. No CSS (`src/styles/payload-admin.css`), oculte `.template-default__nav-toggler-wrapper`/`.app-header__mobile-nav-toggler`, use grade de 1 coluna abaixo de 1024 px e 264 px + `minmax(0,1fr)` a partir de 1024 px; `.bl-nav-shell` fica `sticky` no mobile.
- Tipografia do admin igual à home: o Payload define `html { font-size: 13px }` e `--base: calc((20/13)*1rem)`. O `payload-admin.css` força `html { font-size: 16px }`, `--base: 20px`, `--base-body-size: 16`, `--theme-baseline-body-size: 16px`, corpo 16 px/1,65 e títulos em px; a barra lateral usa `src/styles/barra-lateral.css` (px) e os apelidos `--color-*`/`--font-*` definidos no `:root` do admin.
- Seção `ADMIN` (`itensAdminPorPapel` em `src/lib/admin/navegacao.ts`, testada em `tests/admin-navegacao.test.ts`): admin vê, nesta ordem, `PAINEL administrativo` (`/admin/painel`), `CONTEÚDOS adaptativos` (`/admin/conteudo`), `LABORATÓRIO de design` (`/admin/laboratorio`), `painel de USUÁRIOS` (`/admin/usuarios`), `INSTRUÇÕES administrativas` (`/admin/instrucoes`) e `SAIR` (`/admin/sair`); editor vê `PAINEL administrativo` e `SAIR`; sem sessão, nada. `SAIR` usa o mesmo estilo dos demais itens (sem `bl-logout-label`). No site público, a seção vem de `SecaoAdminSidebar` (servidor, dentro de `<Suspense>`, `src/lib/auth/sessao.ts`); editor não vê Laboratório/Usuários/Instruções e recebe 404 nessas views.
- No CSS do admin, `.collapsible__toggle` precisa continuar `color: transparent` (o rótulo nativo “Alternar bloco” não pode aparecer sobre as caixas editáveis) e inputs internos `.rs__input`/`.section-title__input` não podem ser atingidos pelos estilos genéricos de campo; no mobile, a grade usa `grid-template-rows: auto minmax(0,1fr)` e título/metadados do documento quebram linha sem corte.
- Qualquer mudança em `admin.components` exige `npm run generate:importmap` e commit de `src/app/(payload)/admin/importMap.js`. Mudança de schema continua exigindo `npm run generate:types` e migração.

## Ordem das fases de conteúdo (ver `docs/ROADMAP.md`)

O visual e as ferramentas do produto vêm antes do CMS. As Fases 2 e 3 não alteram schema, coleções, globais nem migrações.

- **Fase 4 — conteúdo real mínimo (implementada em 22/12/2026):** coleção `Artigos` (ID numérico público `/artigos/{id}`, `slug` interno, `publicado`, autor padrão `Lidriel`, `topicos` a partir da lista canônica pura, `fontes`, `blocos` com `para`) e globais `Ajuda`, `Sobre`, `Duvidas`; queries cacheadas em `src/lib/conteudo/queries.ts` com tags `artigos`/`ajuda`/`sobre`/`duvidas`; eventos de revalidação no mapa fixo; seed `npm run db:seed:conteudo`; migração `20261222_032858_artigos_e_paginas_apoio`; `ConfiguracoesSite` oculto (remoção física no 2º deploy). Sem rascunhos/versões, sem Lexical, sem `Topicos` no CMS, sem `PaginaEmergencia`, sem preview.
- **Fase 5 — operação completa (próxima):** `Topicos` com `slug` imutável, sem create/delete pelo admin, `nome`/`descricao` editáveis, `src/lib/raio-x/topicos.ts` puro (sem `fs`, `payload` ou env), sync idempotente + teste de contrato; rascunhos/versões, Lexical (`@payloadcms/richtext-lexical`), preview autenticado e agendamento; `PaginaEmergencia` (global somente staff edita, evento `emergencia`) e canais oficiais revisados; remoção física de `ConfiguracoesSite`.
- A pessoa escritora já tem o guia (`docs/GUIA-DE-CONTEUDO.md`) e o painel `/admin/instrucoes`.

## Checklist de verificação

- [ ] `npm run generate:types` (se mudou schema) e `npm run generate:importmap` (se mudou schema ou `admin.components`) rodados e commitados.
- [ ] Se alterou `src/components/admin/` ou `src/styles/payload-admin.css`: login, dashboard e views `/admin/painel`, `/admin/conteudo`, `/admin/laboratorio`, `/admin/usuarios`, `/admin/instrucoes` e `/admin/sair`, sidebar idêntica à da home (grupos públicos + seção ADMIN com 6 atalhos e item ativo, `SAIR` sem `bl-logout-label`), fontes 16 px como na home e telas de lista/edição conferidos em 360 px e desktop, sem cores/cantos/sombras.
- [ ] `Configurações do site` ausente do menu, dos cartões e dos metadados (global `admin.hidden: true` até o 2º deploy).
- [ ] Seed idempotente (`npm run db:seed:conteudo`; `--somente-se-vazio` preserva artigos existentes) sem duplicar artigos/globais e `example.org` preservado até revisão.
- [ ] Migração criada em `src/migrations` e aplicada em banco vazio de teste.
- [ ] Testes de acesso e validação atualizados (`npm test`).
- [ ] `npm run lint`, `npm run typecheck` e `npm run build` verdes.
- [ ] `AGENTS.md` e `README.md` atualizados se a regra/arquitetura mudou.
