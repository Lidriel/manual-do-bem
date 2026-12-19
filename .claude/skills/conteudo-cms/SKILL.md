---
name: conteudo-cms
description: Usar ao alterar coleções, campos, blocos do editor, mídia, globais, tipos gerados ou migrações do Payload CMS do Manual do BEM.
---

# Skill: conteúdo e CMS (Payload 3 + Neon + Vercel Blob)

## Quando usar

Sempre que a tarefa envolver o painel `/admin`, coleções, globais, campos, blocos do editor, uploads de mídia, acesso de usuários, tipos gerados ou migrações de banco.

## Antes de começar

1. Leia `AGENTS.md` (regras invioláveis, seção 4 sobre migrações e seção 9 sobre acesso).
2. Confira `src/payload.config.ts`, `src/collections/`, `src/globals/`, `src/lib/acesso.ts` e `src/lib/revalidacao/eventos.ts`.
3. Se precisar de uma API do Payload, leia os tipos em `node_modules/payload/dist/` em vez de supor comportamento.

## Regras da casa

- `push: false` sempre. Nunca altere schema direto no banco nem remova `push: false`.
- Toda mudança de schema: editar config → `npm run generate:types` → `npm run generate:importmap` → `APP_ENV=dev npm run db:migrate:create -- <nome>` → revisar a migração → `npm run db:migrate` local → commitar migração + tipos + importMap.
- Nunca editar migração já aplicada. Mudança destrutiva em dois deploys (expandir → contrair).
- `Usuarios`: `admin` e `editor`, sem cadastro público; editor só vê o próprio usuário e não altera `papel`. Reutilize `acessoAdmin`, `acessoStaff`, `acessoPublico`, `negarAcesso`, `acessoLeituraUsuario`, `eAdmin`, `eStaff` de `src/lib/acesso.ts`.
- `Midia`: `alt` obrigatório (bloqueia upload sem alt), apenas imagens (`jpeg`, `png`, `webp`, `avif`, sem SVG), variantes finais `miniatura` (320), `cartao` (640), `capa` (1200) em WebP. Upload via Vercel Blob quando `BLOB_READ_WRITE_TOKEN` existir; senão, disco local `./midia`. Com o Blob ativo, `disablePayloadAccessControl: true` gera URLs públicas diretas do Blob (aceitas pelo `remotePatterns` do `next/image`); `normalizarUrlImagem` em `src/lib/conteudo/urls.ts` converte URLs absolutas do próprio site em caminho relativo `/api/midia/file/...` para o fallback local.
- `ConfiguracoesSite`: leitura pública, update apenas de `admin` (editor não altera configurações). Hooks usam `revalidarConteudo('site')` (nunca `revalidateTag`/`revalidatePath` direto).
- `Midia`: hooks usam `revalidarConteudo('midia')`; respeite `context.skipRevalidate`.
- Leitura pública futura (`Capitulos` etc.): `draft: false`, `overrideAccess: false`, `_status = published`. Rascunhos e preview só para staff — veja `AGENTS.md` seção 5.
- A pessoa escritora não é técnica: priorize campos claros, com `description` em português, agrupamento no admin e nada que exija código.

## Fase 2 (quando chegar)

- `Topicos`: `slug` imutável, sem create/delete pelo admin; `nome`/`descricao` editáveis; `src/lib/raio-x/topicos.ts` puro (sem `fs`, `payload` ou env). Sync idempotente + teste de contrato.
- `Capitulos`: rascunhos/versões, Lexical (`@payloadcms/richtext-lexical`), blocos `FacaAgora`, `Atencao`, `SaibaMais`, fontes oficiais, data de revisão, capa opcional. Adicionar eventos de revalidação ao mapa fixo e testar.
- `PaginaEmergencia`: global somente staff edita; evento `emergencia`.

## Checklist de verificação

- [ ] `npm run generate:types` e `npm run generate:importmap` rodados (se mudou schema).
- [ ] Migração criada em `src/migrations` e aplicada em banco vazio de teste.
- [ ] Testes de acesso e validação atualizados (`npm test`).
- [ ] `npm run lint`, `npm run typecheck` e `npm run build` verdes.
- [ ] `AGENTS.md` e `README.md` atualizados se a regra/arquitetura mudou.
