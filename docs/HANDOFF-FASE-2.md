# Handoff — Fase 2 (Conteúdo e painel)

> Documento para retomar o Manual do BEM em uma janela nova do Claude Code, com contexto limpo.
> **Leia antes:** `AGENTS.md`, `README.md` e as skills em `.claude/skills/` (especialmente `conteudo-cms`, `raio-x` e `publicar-verificar`). Este arquivo complementa as regras com o estado real do projeto e o roteiro da Fase 2; em caso de conflito, `AGENTS.md` prevalece.

**Registro da Fase 1:** 19/12/2026.

## 1. Situação atual

- **Fase 1 concluída e em produção** em <https://manualdobem.com.br>.
- `main` no commit de merge `87c30aa` (PR #2), depois do PR #1 (`35b2c8b`).
- Validações manuais concluídas em produção:
  - upload de mídia com `alt` obrigatório, variantes WebP no Blob e **imagem exibida na home** (correção do PR #2);
  - conta **editor** acessa o `/admin`, edita Mídias, mas **não** altera Configurações do site nem usuários (comportamento esperado);
  - Preview da Vercel do PR #2 ficou **Ready**, validando a migração na branch Neon `preview`.
- Conteúdo já cadastrado em produção: `ConfiguracoesSite` preenchido, primeiro admin (mantenedor) e uma conta editor, uma mídia de teste (`Manual do Bem2.webp`, 2000×1000).
- Limpeza feita pelo mantenedor: `postgres.txt` apagado e branch remota `feat/teste-preview` removida.
- Ainda existem as branches `fix/midia-url-publica-blob` (local e remota) e `fix/midia-url-publica-blob` já mesclada; podem ser removidas quando incomodarem.

## 2. Ambientes e configuração (sem valores secretos)

Nunca coloque segredos, connection strings ou tokens neste repositório, em logs ou no chat. Os valores reais estão apenas em `.env.local` (ignorado pelo Git) e nos painéis da Vercel/Neon.

### Produção e Vercel

- Site público: `https://manualdobem.com.br` (apex é o domínio principal; `www.manualdobem.com.br` redireciona 308 para o apex).
- DNS do domínio nos nameservers da Vercel (`ns1.vercel-dns.com`/`ns2.vercel-dns.com`); não é necessário mexer no Registro.br para mudanças de projeto.
- Projeto Vercel: `manual-do-bem`, equipe `eli-adriel-s-projects`, plano Hobby.
- Branch de produção: `main`. Build: `npm run vercel-build` = `node scripts/db-migrate.mjs migrate && next build`.
- Environment Variables:
  - **Production:** `APP_ENV=prod`, `DATABASE_URL`/`DATABASE_URL_DIRECT` da branch Neon `prod`, `PAYLOAD_SECRET`, `REVALIDATE_SECRET`, `SITE_URL=https://manualdobem.com.br`, `BLOB_READ_WRITE_TOKEN`.
  - **Preview:** `APP_ENV=preview`, URLs da branch Neon `preview`, segredos próprios de Preview, `BLOB_READ_WRITE_TOKEN`. `SITE_URL` deve ficar vazio em Preview para o helper usar `VERCEL_URL`.
- URLs `.vercel.app` (inclusive previews) ficam atrás do Vercel Authentication/SSO; o domínio próprio de produção é público.
- **Preview só é criado quando há push de commit** para uma branch diferente de `main` (ou PR com diferença). Criar branch vazia no GitHub não dispara deploy.

### Neon

- PostgreSQL 17, região `sa-east-1`, branches: `prod` (Vercel Production), `preview` (Vercel Preview) e `dev` (local).
- `DATABASE_URL` (pooled, host com `-pooler`) é usada em runtime; `DATABASE_URL_DIRECT` (sem pool) é usada por `scripts/db-migrate.mjs` em migrações.
- Estado das migrações:
  - `prod`: migração inicial aplicada pelo deploy de produção;
  - `preview`: validada pelo build do Preview do PR #2;
  - **`dev`: a migração inicial ainda NÃO foi aplicada** (verificado em 19/12/2026: `20261219_182034_inicial` aparece como `No` em `npm run db:migrate:status`). Antes de criar novas migrações da Fase 2, rode `npm run db:migrate` no ambiente local para aplicar a inicial na branch `dev`.

### Vercel Blob e `.env.local`

- Blob store público do Vercel; `BLOB_READ_WRITE_TOKEN` está configurado na Vercel (Production e Preview).
- No `.env.local` local: `APP_ENV=dev`, URLs da branch `dev`, `PAYLOAD_SECRET` e `REVALIDATE_SECRET` locais, `BLOB_READ_WRITE_TOKEN` **vazio** (uploads locais vão para `./midia`, ignorado pelo Git) e `SITE_URL=https://manualdobem.com.br`.
- Para testar revalidação no servidor local (`npm run dev`), use temporariamente `SITE_URL=http://localhost:3000`; em produção o valor é `https://manualdobem.com.br`.
- O Blob tem um arquivo de mídia com variantes; a coleção `Midia` usa `disablePayloadAccessControl: true` e o plugin gera URLs públicas diretas (`https://<store>.public.blob.vercel-storage.com/...`). `src/lib/conteudo/urls.ts` (`normalizarUrlImagem`) converte URLs absolutas do próprio site em caminho relativo para o fallback local.

## 3. O que já existe no código

- **Stack:** Next.js 16.5.3 (App Router, `cacheComponents: true`, `partialPrefetching: true`), React 19, TypeScript estrito, Tailwind 4, Payload 3.97 (`@payloadcms/next`, `@payloadcms/db-postgres`, `@payloadcms/storage-vercel-blob`), Neon, Vercel Blob, Vitest, ESLint, Prettier, GitHub Actions.
- **Coleções:** `Usuarios` (admin/editor, sem cadastro público; primeiro usuário forçado a admin; editor vê só a si mesmo e não altera `papel`), `Midia` (`alt` obrigatório, jpeg/png/webp/avif sem SVG, variantes WebP `miniatura` 320, `cartao` 640, `capa` 1200; hooks `revalidarConteudo('midia')`).
- **Global:** `ConfiguracoesSite` (nome, descricaoCurta, contato; leitura pública, update só admin; hook `revalidarConteudo('site')`).
- **Queries públicas:** `src/lib/conteudo/queries.ts` (`getConfiguracoesSite`, `getUltimaMidia`) com `'use cache'`, `cacheTag`, `cacheLife({ stale: 300, revalidate: 300, expire: 600 })` e fallback seguro quando o banco está indisponível (usado no build da CI).
- **Revalidação:** `src/lib/revalidacao/revalidar.ts` (`revalidarConteudo`) chama `POST {SITE_URL ou https://VERCEL_URL}/revalidar` com `x-revalidate-secret`, timeout de 3 s, nunca lança nem desfaz o salvamento. `src/app/revalidar/route.ts` fica fora de `/api`, valida segredo com `segredoConfere` (sha256 + `timingSafeEqual`) e corpo com Zod estrito `{ evento }`; tags/paths vêm do mapa fixo `src/lib/revalidacao/eventos.ts`.
- **Eventos atuais:** apenas `site` (tag `site`, path `/` layout) e `midia` (tag `midia`, path `/`).
- **Headers/segurança:** `next.config.ts` adiciona headers de segurança sem bloquear `/revalidar`; imagens aceitam `*.public.blob.vercel-storage.com` e `/api/midia/file/**`; Payload com `telemetry: false`; `push: false` no adapter Postgres e migrações em `src/migrations`.
- **Testes:** 8 arquivos / 38 testes na Fase 1.
- **Acessos e documentos:** `AGENTS.md` é a fonte de verdade; `CLAUDE.md` importa `@AGENTS.md`; skills em `.claude/skills/`.

### Cuidados conhecidos

- **Next.js 16.5.3:** antes de codar, leia o guia relevante em `node_modules/next/dist/docs/`. `revalidateTag` exige dois argumentos: `revalidateTag(tag, { expire: 0 })`.
- **Payload:** consulte tipos em `node_modules/payload/dist/` antes de supor APIs (Draft Mode, `payload.auth({ headers })`, versões, Lexical).
- **Nunca** use `push` do Drizzle; schema só por migração versionada (`npm run db:migrate:create -- <nome>`, somente `APP_ENV=dev`). Nunca edite migração já aplicada.
- `npm run format:check` tem falhas pré-existentes em ~40 arquivos (fim de linha/estilo) e o CI **não** roda esse comando. Não rode `npm run format` no repositório inteiro; formate apenas arquivos novos/alterados. `.prettierignore` ainda lista `DOCUMENTAÇÃO.txt`, que não existe mais (limpeza opcional).
- Build local sem banco/migração aplicada loga `[conteudo] Falha ao ler ...; usando padrão` — é o fallback seguro esperado.
- **Nunca** commite `.env*` (exceto `.env.example` sem valores), credenciais, dumps ou dados pessoais. Respostas do Raio-X/progresso do leitor ficam só no aparelho (Fase 4).

## 4. Forma de trabalhar com o mantenedor

- O mantenedor é **leigo em programação** e fala português. Explique comandos e passos de painel (Vercel/Neon/GitHub) de forma simples, um passo por vez, sem pedir para ele colar segredos no chat.
- Ele executa ações em painéis quando necessário e informa o resultado; valide de fora por `curl`/API quando possível.
- **Git/PR (regra padrão):** commits locais em branch própria, sem `git push` para `main` e sem abrir/mesclar PR automaticamente; o mantenedor revisa, dá push e abre o PR. Só faça push/PR se ele autorizar explicitamente naquela tarefa. Nunca faça merge nem push para `main`.
- Antes de encerrar uma tarefa, rode `npm run lint`, `npm run typecheck`, `npm test` e `npm run build`. Atualize `README.md`, `AGENTS.md` e a skill correspondente quando arquitetura, schema, regra ou fluxo mudar.
- Commits devem terminar com `Co-Authored-By: Claude Code <noreply@anthropic.com>`; corpos de PR devem terminar com `🤖 Generated with [Claude Code](https://claude.com/claude-code)`.

## 5. Objetivo da Fase 2

Escopo aprovado no `README.md` (seção “Fases”):

> `Topicos` com lista canônica pura, sync e teste de contrato; `Capitulos` com rascunhos, versões, Lexical, blocos, capa, fontes e data de revisão; `PaginaEmergencia`; hooks de revalidação; `/preview` com Draft Mode autenticado e reconferência de sessão; capítulo-exemplo e `docs/GUIA-DE-CONTEUDO.md`.

### Antes de escrever código

1. Confirme branch e estado (`git status`, `git log --oneline -5`). Se este handoff ainda não estiver na `main`, leve-o para a branch de trabalho ou mescle-o primeiro; crie `feat/fase-2-conteudo` a partir da `main`.
2. Leia `AGENTS.md` inteiro, a seção de Fases do `README.md` e as skills `conteudo-cms`, `raio-x`, `publicar-verificar` e `design-ui`.
3. Rode `npm run db:migrate:status` e aplique a migração inicial pendente na branch Neon `dev`: `npm run db:migrate`.
4. Faça um plano curto e fatie o trabalho em PRs pequenos (sugestão abaixo). O mantenedor prefere revisar diffs menores.

### Fatiamento sugerido (PRs)

#### PR 2A — Tópicos

- Criar `src/lib/raio-x/topicos.ts` **100% puro** (sem `fs`, sem `payload`, sem `process.env`), com `TOPICOS as const` e o tipo `TopicoSlug`; é a única fonte canônica dos slugs.
- Criar a coleção `Topicos` no Payload:
  - `slug` imutável; não se cria nem apaga tópico pelo admin (`negarAcesso` em create/delete; apenas `nome`/`descricao` editáveis; admin/editor conforme regra de acesso a definir e documentar — use helpers de `src/lib/acesso.ts`).
  - Script de sincronização **idempotente** a partir de `TOPICOS` (sobe tópicos novos, atualiza nome/descrição, não altera slugs existentes; usar `context.skipRevalidate` em cargas/seeds).
  - Teste de contrato comparando o banco com `TOPICOS` (slugs e ordem/lista canônica).
- Revalidação: adicionar o evento correspondente ao mapa fixo de `src/lib/revalidacao/eventos.ts` e aos testes, seguindo `AGENTS.md`: tópico → tags `topicos`, `capitulos` e catálogos. Atualize `AGENTS.md`/`README.md`/skill `conteudo-cms` e `raio-x` se o contrato de eventos mudar.
- Gerar tipos/importmap e migração (`npm run generate:types`, `npm run generate:importmap`, `npm run db:migrate:create -- <nome>`, revisar e aplicar na `dev`). Sempre commitar tipos, importmap e migração.

#### PR 2B — Capítulos e pré-visualização

- Instalar `@payloadcms/richtext-lexical` compatível com Payload 3.97 e configurar o editor no `payload.config.ts`.
- Criar `src/collections/Capitulos.ts` (e blocos em `src/blocks/`: `FacaAgora`, `Atencao`, `SaibaMais`) com:
  - campos de conteúdo: título, slug, resumo, eixo, tópicos (relação com `Topicos`/slugs canônicos), tempo de leitura, capa (relação com `Midia`), conteúdo Lexical, fontes oficiais (órgão/título/link) e data de revisão;
  - **rascunhos e versões** (`_status`, `versions`/`drafts`) e `readVersions` só para staff;
  - acesso: leitura pública só `_status = published`, `draft: false`, `overrideAccess: false`; escrita/leitura de rascunhos/versões apenas staff.
- Queries públicas em `src/lib/conteudo/queries.ts` (catálogo e capítulo por slug) com `'use cache'`, `cacheTag`/`cacheLife` e fallback seguro; o servidor só entrega catálogo público de capítulos publicados.
- Revalidação de capítulos: publicar/editar/despublicar/excluir/renomear → tags `capitulos`, `capitulo:<slug>` (+ slug antigo) e paths `/`, `/manual`, `/capitulos`, `/capitulos/<slug>` (+ caminho antigo). Rascunho salvo **não** revalida (`doc._status === 'published' || previousDoc?._status === 'published'`; exclusão só se era publicado); respeite `context.skipRevalidate`.
  - **Decisão de contrato a tomar no início:** o endpoint atual só aceita `{ evento }` com mapa fixo, mas capítulos precisam de tag/path por slug. Evolua o contrato mantendo a regra de segurança: valide um payload Zod estrito (evento + slug/slugAnterior com padrão restrito) e derive tags/paths de **templates fixos do servidor**; nunca aceite tags/paths/strings arbitrárias do cliente. Atualize `AGENTS.md`, README e testes de eventos/rota.
- Rota de pré-visualização (`/preview?slug=...`) e `/preview/sair`:
  - `/preview` só chama `draftMode().enable()` depois de `payload.auth({ headers })` confirmar sessão staff; caso contrário, `404`;
  - a página de preview só consulta rascunho se `draftMode().isEnabled` **e** a sessão staff for reconfirmada no servidor, com `draft: true`, `overrideAccess: false`, `user`, sem cache, `Cache-Control: no-store` e `noindex`;
  - `/preview/sair` desabilita Draft Mode. Nunca confie apenas no cookie de Draft Mode ou em segredo de URL.
  - Consulte os docs do Next 16.5.3 em `node_modules/next/dist/docs/` e os tipos do Payload para `draftMode`/`payload.auth`.
- Testes: acesso (público x editor x admin, rascunho não vaza), revalidação (eventos e slug antigo), segurança do preview (sem sessão staff → 404; draft não acessível publicamente).

#### PR 2C — Emergência, exemplo e guia

- Criar a global `PaginaEmergencia` (conteúdo e canais oficiais; leitura pública, edição por staff conforme `AGENTS.md`/skill `conteudo-cms`) e o evento `emergencia` no mapa fixo: tag `emergencia` e paths `/emergencia`, `/`, `/manual`.
- Criar um capítulo-exemplo via seed idempotente com `context.skipRevalidate` (sem revalidar em carga), usando fontes oficiais e data de revisão.
- Criar `docs/GUIA-DE-CONTEUDO.md` em linguagem simples para a pessoa escritora (como entrar no `/admin`, criar/editar mídia, rascunho, pré-visualizar, fontes, data de revisão, o que não prometer).
- Atualizar `README.md`, `AGENTS.md` e skills afetadas; regenerar tipos/importmap; criar migração e testar na `dev`.

### Critérios de conclusão da Fase 2

- [ ] `Topicos` sincronizado e teste de contrato passando contra o banco de teste/dev.
- [ ] `Capitulos` com rascunho/versão, Lexical, blocos, capa, fontes e data de revisão; leitura pública só de publicados.
- [ ] `/preview` bloqueia não-staff e nunca serve rascunho sem Draft Mode + sessão staff reconfirmada; `/preview/sair` funciona.
- [ ] `PaginaEmergencia` criada com evento próprio.
- [ ] Hooks de revalidação respeitam rascunho, `skipRevalidate`, slug antigo e o mapa fixo seguro; testes de eventos/rota atualizados.
- [ ] `npm run lint`, `npm run typecheck`, `npm test`, `npm run build` verdes.
- [ ] Migração(ões) criada(s) e aplicada(s) na branch Neon `dev`; Preview do PR aplica na branch `preview` sem erro.
- [ ] `README.md`, `AGENTS.md` e skills atualizados; `docs/GUIA-DE-CONTEUDO.md` e capítulo-exemplo prontos.
- [ ] Após merge, verificação em produção: site, `/admin`, preview autenticado e revalidação sem deploy.

## 6. Como retomar amanhã

Abra o Claude Code na pasta do repositório e comece com algo como:

> Leia `AGENTS.md`, `README.md` e `docs/HANDOFF-FASE-2.md`. Vamos executar a Fase 2. Antes de alterar código, me apresente um plano curto do primeiro PR (Tópicos) e confirme o estado do Git e das migrações na branch Neon `dev`.

Se o documento ainda não estiver na `main`, verifique em qual branch ele está (`git branch --show-current`) e decida com o mantenedor se ele entra na `main` antes de abrir `feat/fase-2-conteudo`.
