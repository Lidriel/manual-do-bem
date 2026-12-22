---
name: publicar-verificar
description: Usar antes de publicar ou revisar um deploy (preview ou produção): checklist de qualidade, migrações no Neon, variáveis na Vercel, revalidação e verificação pós-deploy.
---

# Skill: publicar e verificar

## Quando usar

Antes de pedir revisão/push de uma branch, ao configurar Vercel/Neon, ao investigar falha de deploy/migração ou ao validar um preview.

## Lembretes de governança

- **Nunca faça push para `main` nem abra/mescle PRs por conta própria.** Deixe commits locais na branch da tarefa e informe ao mantenedor os comandos para ele dar push e abrir o PR.
- CI precisa ficar verde (`lint`, `typecheck`, `test`, `build` + migrações no Postgres de serviço) antes do merge.

## Checklist local antes de encerrar a tarefa

- [ ] Formatar apenas os arquivos novos/alterados (não rode `npm run format` no repositório inteiro; há falhas pré-existentes de `format:check`)
- [ ] `npm run lint`
- [ ] `npm run typecheck`
- [ ] `npm test`
- [ ] `npm run build` (pode rodar sem banco; fallback das queries evita quebra)
- [ ] Se mudou schema: `npm run generate:types`, `npm run generate:importmap`, migração criada e aplicada em banco local/vazio de teste
- [ ] Nenhum segredo, `.env` ou dado sensível no `git status`
- [ ] `README.md`, `AGENTS.md` e skills atualizados quando necessário

## Migrações e ambientes

- Neon: branch `dev` (local), `preview` (Vercel Preview) e `prod` (Vercel Production). CI usa Postgres de serviço, nunca produção.
- `vercel-build` = `node scripts/db-migrate.mjs migrate && next build`.
- Guarda: `APP_ENV` precisa existir e bater com `VERCEL_ENV` na Vercel (`prod`/`preview`); `APP_ENV=ci` é recusado na Vercel; `migrate:create` só local.
- Em falha de migração, o deploy falha e a versão anterior continua. Nunca rode `push` do drizzle.
- Antes de migração destrutiva: snapshot/branch no Neon; expandir → contrair em dois deploys.
- Contingência do `preview` compartilhado: veja README (mover migrações para fora do build ou branch Neon por preview). Se adotar, atualize `AGENTS.md` e esta skill.

## Variáveis na Vercel

- Production: `APP_ENV=prod`, `DATABASE_URL`/`DATABASE_URL_DIRECT` da branch `prod`, `PAYLOAD_SECRET`, `REVALIDATE_SECRET`, `SITE_URL`, `BLOB_READ_WRITE_TOKEN`.
- Preview: `APP_ENV=preview`, URLs da branch `preview`, segredos e token do Blob; `SITE_URL` opcional (usa `VERCEL_URL`).
- Confira que o domínio `manualdobem.com.br` aponta para Production e que `www` redireciona.

## Verificação pós-deploy / preview

- [ ] Abrir `/` e confirmar a jornada pública (Início com dados fictícios de demonstração até a Fase 4, barra lateral com links para `/manual`, `/raio-x`, `/emergencia` etc.); confirmar que a página mínima da Fase 1 não existe mais.
- [ ] Conferir acessos do laboratório: deslogado, `/laboratorio` → `/admin/login`; logado como editor → 404; logado como admin → vitrine; em produção (`APP_ENV=prod`) → 404.
- [ ] Logado como admin, confirmar na sidebar do site a seção `ADMIN` (Painel admin, Mídias, Laboratório, Configurações do site, Usuários, Sair) e item ativo; como editor, só Painel admin e Sair; deslogado, nenhuma seção; testar também a gaveta mobile (360 px).
- [ ] Acessar `/admin` (criar primeiro admin se banco vazio) e confirmar login e dashboard no design do site (tema claro monocromático, marca “B” + “Manual do BEM”, cartões de atalho, fontes 16 px iguais às da home). Confirmar que a barra lateral é a **mesma da home** (todos os grupos públicos preservados) com a seção ADMIN ao final, item ativo, gaveta mobile e, para admin, **Laboratório** logo abaixo de **Mídias**; como editor, apenas Painel admin e Sair.
- [ ] Enviar imagem **sem** `alt` → deve ser bloqueado; com `alt`, confirmar variantes `miniatura`, `cartao`, `capa` em WebP no Blob e exibição na home.
- [ ] Alterar `ConfiguracoesSite` e confirmar que o site atualiza sem novo deploy (tag `site` revalidada).
- [ ] `POST /revalidar` com segredo errado → 401; evento inválido/campo extra → 400; evento válido → 200.
- [ ] Confirmar nos logs que falha de revalidação é apenas logada e não impede o salvamento.
- [ ] Em previews, confirmar que `VERCEL_URL` foi usada para `/revalidar` e que headers de segurança não bloquearam o endpoint.
- [ ] Em produção, conferir HTTPS, redirecionamento de `www`, 404 e metadados de compartilhamento.
- [ ] Testar em emulação mobile (360×800) e, nas fases seguintes, QA de acessibilidade e rede sem dados sensíveis.

## Fase 6 — endurecimento e lançamento (checklist final)

Só depois de as telas, o CMS e a operação de conteúdo estarem estáveis (ver `docs/ROADMAP.md`):

- [ ] Acessibilidade: navegação por teclado, foco visível, contraste WCAG AA, `prefers-reduced-motion`, alvos de toque ≥ 44 px.
- [ ] Desempenho em celular real e Lighthouse/PageSpeed; imagens com `sizes` e dimensões corretas.
- [ ] SEO/OG/sitemap/robots, página 404 e estados de erro; `/laboratorio` fora de sitemap, restrito a admin e respondendo 404 em produção; conferir que as rotas públicas da jornada não expõem dados sensíveis nem `noindex` indevido.
- [ ] Revisão de privacidade e da aba Rede: nenhuma resposta do Raio-X ou progresso em requisições, logs ou analytics.
- [ ] Headers de segurança sem bloquear `/revalidar`; nenhum segredo no repositório ou no build.
- [ ] Testes E2E e de regressão visual (Playwright) passando no CI.
- [ ] Backup/restauração do Neon testado; observabilidade mínima definida; analytics sem cookies, se houver.
- [ ] Produção conferida em 360 px e desktop; checklist de lançamento revisado com o mantenedor.
