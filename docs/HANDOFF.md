# Handoff — Manual do BEM

> Documento para retomar o projeto em uma janela nova do Claude Code, com contexto limpo.
> **Leia antes:** `AGENTS.md`, `README.md`, `docs/ROADMAP.md` e as skills em `.claude/skills/`. Este arquivo registra o estado real dos ambientes e do repositório; o roteiro de fases fica em `docs/ROADMAP.md`. Em caso de conflito de regras, `AGENTS.md` prevalece.

**Registro da Fase 1:** 19/12/2026.
**Replanejamento das fases:** 21/12/2026 (ver `docs/ROADMAP.md`).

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
- O planejamento antigo (issue #3 e `docs/HANDOFF-FASE-2.md`) foi substituído pelo novo roteiro em `docs/ROADMAP.md` e por issues menores por fatia.
- **Próximo trabalho:** Fase 2 do novo roteiro — **Laboratório visual e ferramentas**.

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
  - **`dev`: a migração inicial ainda NÃO foi aplicada** (verificado em 19/12/2026: `20261219_182034_inicial` aparece como `No` em `npm run db:migrate:status`). As Fases 2 e 3 não alteram schema; antes de criar a primeira migração da Fase 4, rode `npm run db:migrate` no ambiente local para aplicar a inicial na branch `dev`.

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
- **Nunca** commite `.env*` (exceto `.env.example` sem valores), credenciais, dumps ou dados pessoais. Respostas do Raio-X/progresso do leitor ficam só no aparelho (Fases 3–4).

## 4. Forma de trabalhar com o mantenedor

- O mantenedor é **leigo em programação** e fala português. Explique comandos e passos de painel (Vercel/Neon/GitHub) de forma simples, um passo por vez, sem pedir para ele colar segredos no chat.
- Ele executa ações em painéis quando necessário e informa o resultado; valide de fora por `curl`/API quando possível.
- **Git/PR (regra padrão):** commits locais em branch própria, sem `git push` para `main` e sem abrir/mesclar PR automaticamente; o mantenedor revisa, dá push e abre o PR. Só faça push/PR se ele autorizar explicitamente naquela tarefa. Nunca faça merge nem push para `main`.
- Antes de encerrar uma tarefa, rode `npm run lint`, `npm run typecheck`, `npm test` e `npm run build`. Atualize `README.md`, `AGENTS.md` e a skill correspondente quando arquitetura, schema, regra ou fluxo mudar.
- Commits devem terminar com `Co-Authored-By: Claude Code <noreply@anthropic.com>`; corpos de PR devem terminar com `🤖 Generated with [Claude Code](https://claude.com/claude-code)`.

## 5. Próxima etapa (Fase 2 do novo roteiro)

Escopo detalhado em [`docs/ROADMAP.md`](ROADMAP.md): montar o laboratório visual em `/laboratorio`, validar identidade/tokens/kit de componentes, definir o mapa de telas e ferramentas do MVP em `docs/DIRECAO-VISUAL.md` e registrar o fluxo de verificação visual — sem alterar schema, migrações ou CMS.

### Como retomar

Abra o Claude Code na pasta do repositório e comece com algo como:

> Leia `AGENTS.md`, `README.md`, `docs/ROADMAP.md`, `docs/HANDOFF.md` e as skills `design-ui` e `publicar-verificar`. Vamos executar a Fase 2 (Laboratório visual e ferramentas). Antes de alterar código, confirme o estado do Git e me apresente o plano curto da primeira fatia.
