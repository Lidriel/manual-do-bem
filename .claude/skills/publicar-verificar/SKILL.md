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
- [ ] Em entrega que inclui conteúdo semeado: `npm run db:seed:conteudo` (idempotente; `--forcar` só quando a intenção for sobrescrever; `--somente-se-vazio` usada no `vercel-build`) e conferência de que o seed respeita `context.skipRevalidate`
- [ ] Nenhum segredo, `.env` ou dado sensível no `git status`
- [ ] `README.md`, `AGENTS.md` e skills atualizados quando necessário

## Migrações e ambientes

- Neon: branch `dev` (local), `preview` (Vercel Preview) e `prod` (Vercel Production). CI usa Postgres de serviço, nunca produção.
- `vercel-build` = `node scripts/db-migrate.mjs migrate && tsx scripts/semear-conteudo.ts --somente-se-vazio && next build`.
- Guarda: `APP_ENV` precisa existir e bater com `VERCEL_ENV` na Vercel (`prod`/`preview`); `APP_ENV=ci` é recusado na Vercel; `migrate:create` só local.
- Em falha de migração, o deploy falha e a versão anterior continua. Nunca rode `push` do drizzle.
- Antes de migração destrutiva: snapshot/branch no Neon; expandir → contrair em dois deploys. `ConfiguracoesSite` segue oculto no schema até a remoção física no 2º deploy (o 1º já tirou do menu, dos cartões e dos metadados).
- Conteúdo inicial do CMS: a migração `20261222_032858_artigos_e_paginas_apoio` só cria as tabelas; o `vercel-build` roda o seed `--somente-se-vazio` em seguida, preenchendo banco vazio em preview/produção. Se o banco já tiver artigos, o seed automático não recria nem sobrescreve; para rodar manualmente use `npm run db:seed:conteudo` com as variáveis do ambiente (sem seed, o site mostra fallback seguro/vazio).
- Contingência do `preview` compartilhado: veja README (mover migrações para fora do build ou branch Neon por preview). Se adotar, atualize `AGENTS.md` e esta skill.

## Variáveis na Vercel

- Production: `APP_ENV=prod`, `DATABASE_URL`/`DATABASE_URL_DIRECT` da branch `prod`, `PAYLOAD_SECRET`, `REVALIDATE_SECRET`, `SITE_URL`, `BLOB_READ_WRITE_TOKEN`.
- Preview: `APP_ENV=preview`, URLs da branch `preview`, segredos e token do Blob; `SITE_URL` opcional (usa `VERCEL_URL`).
- Confira que o domínio `manualdobem.com.br` aponta para Production e que `www` redireciona.

## Verificação pós-deploy / preview

- [ ] Abrir `/` e confirmar a jornada pública: sem perfil salvo termina em `/bem-vindo`; depois do Raio-X, recarregar `/` e confirmar `/manual`. Conferir a barra lateral com os links por rótulo (`BEM-VINDO` `/bem-vindo`, `RAIO-X financeiro` `/raio-x`, `seu MANUAL` `/manual`, `todos os ARTIGOS` `/artigos`, `canais de AJUDA` `/ajuda`, `SOBRE o projeto` `/sobre`, `DÚVIDAS frequentes` `/duvidas`, `CONFIGURAÇÕES` `/configuracoes`) e os redirecionamentos legados (`/meu-manual` → `/manual`, `/emergencia` → `/ajuda`, `/capitulos/{slug}` → `/artigos/{id}` ou 404, `/laboratorio` → `/admin/laboratorio`).
- [ ] Confirmar os 18 artigos em `/artigos/1`..`/artigos/18` (ID numérico, autoria de Lidriel, fontes e data de revisão visíveis, sem selos de demonstração) e as telas `/ajuda`, `/sobre` e `/duvidas` vindas do CMS.
- [ ] Conferir acessos do laboratório: `/laboratorio` redireciona para `/admin/laboratorio` (com `noindex/nofollow`); deslogado, `/admin/laboratorio` → `/admin/login`; logado como editor → 404; logado como admin → vitrine, inclusive em produção (não há mais guarda `APP_ENV`).
- [ ] Logado como admin, confirmar na sidebar do site a seção `ADMIN` na ordem `PAINEL administrativo`, `CONTEÚDOS adaptativos`, `LABORATÓRIO de design`, `painel de USUÁRIOS`, `INSTRUÇÕES administrativas`, `SAIR` (mesmo estilo dos demais, sem `bl-logout-label`) e item ativo; como editor, só `PAINEL administrativo` e `SAIR`; deslogado, nenhuma seção; sem `Configurações do site` nem `Mídias` como item próprio; testar também a gaveta mobile (360 px).
- [ ] Acessar `/admin` (criar primeiro admin se banco vazio) e confirmar login e dashboard no design do site (tema claro monocromático, marca “B” + “Manual do BEM”, cartões `CONTEÚDOS`, `LABORATÓRIO`, `USUÁRIOS` e `INSTRUÇÕES`, fontes 16 px iguais às da home, títulos amigáveis nas views, rótulos nativos em português). Confirmar que a barra lateral é a **mesma da home** (todos os grupos públicos preservados) com a seção ADMIN ao final.
- [ ] Views amigáveis como admin: `/admin/painel`, `/admin/conteudo` (lista dos artigos + atalhos Ajuda/Sobre/Dúvidas/Mídias), `/admin/laboratorio`, `/admin/usuarios`, `/admin/usuarios/account`, `/admin/instrucoes` e `/admin/sair` (encerra a sessão e volta ao login). Como editor: `/admin/conteudo` e `/admin/usuarios/account` abrem; `/admin/laboratorio`, `/admin/usuarios` e `/admin/instrucoes` → 404.
- [ ] Enviar imagem **sem** `alt` → deve ser bloqueado; com `alt`, confirmar variantes `miniatura`, `cartao`, `capa` em WebP no Blob e exibição na home.
- [ ] Editar e publicar um artigo em `Artigos` e confirmar que o site atualiza sem novo deploy (evento `artigos`); despublicar um artigo o remove do site; salvar `Ajuda`, `Sobre` ou `Duvidas` atualiza a tela pública (eventos `ajuda`/`sobre`/`duvidas`). Confirmar que `Configurações do site` não aparece no painel (global `admin.hidden: true`, tabela a remover no 2º deploy).
- [ ] `POST /revalidar` com segredo errado → 401; evento inválido/campo extra → 400; evento válido → 200.
- [ ] Confirmar nos logs que falha de revalidação é apenas logada e não impede o salvamento.
- [ ] Em previews, confirmar que `VERCEL_URL` foi usada para `/revalidar` e que headers de segurança não bloquearam o endpoint.
- [ ] Em produção, conferir HTTPS, redirecionamento de `www`, 404 e metadados de compartilhamento (as páginas públicas não leem mais `ConfiguracoesSite`).
- [ ] No 2º deploy após a remoção do uso de `ConfiguracoesSite`: só então criar a migração destrutiva do global/da tabela e remover o evento `site` do mapa e do endpoint.
- [ ] Testar em emulação mobile (360×800) e, nas fases seguintes, QA de acessibilidade e rede sem dados sensíveis.

## Fase 6 — endurecimento e lançamento (checklist final)

Só depois de as telas, o CMS e a operação de conteúdo estarem estáveis (ver `docs/ROADMAP.md`):

- [ ] Acessibilidade: navegação por teclado, foco visível, contraste WCAG AA, `prefers-reduced-motion`, alvos de toque ≥ 44 px.
- [ ] Desempenho em celular real e Lighthouse/PageSpeed; imagens com `sizes` e dimensões corretas.
- [ ] SEO/OG/sitemap/robots, página 404 e estados de erro; `/admin/laboratorio` restrito a admin em qualquer ambiente (e `/laboratorio` fora de sitemap, só redirecionando); conferir que as rotas públicas da jornada não expõem dados sensíveis nem `noindex` indevido.
- [ ] Revisão de privacidade e da aba Rede: nenhuma resposta do Raio-X ou progresso em requisições, logs ou analytics.
- [ ] Headers de segurança sem bloquear `/revalidar`; nenhum segredo no repositório ou no build.
- [ ] Testes E2E e de regressão visual (Playwright) passando no CI.
- [ ] Backup/restauração do Neon testado; observabilidade mínima definida; analytics sem cookies, se houver.
- [ ] Produção conferida em 360 px e desktop; checklist de lançamento revisado com o mantenedor.
