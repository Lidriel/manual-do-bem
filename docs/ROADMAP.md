# Roteiro do Manual do BEM — fases otimizadas para vibe coding

> Este arquivo é o roteiro oficial das fases. Ele substitui o antigo planejamento da Fase 2 (issue #3 e `docs/HANDOFF-FASE-2.md`). Em caso de conflito de regras, `AGENTS.md` prevalece.
>
> **Leia antes de começar uma fase:** `AGENTS.md`, `README.md`, este roteiro, `docs/HANDOFF.md` e as skills em `.claude/skills/`.

## Por que a ordem mudou

A Fase 1 (plataforma, Payload mínimo, mídia, revalidação, CI) está concluída e em produção. O planejamento anterior colocava logo no início a parte mais pesada e menos visível do produto — tópicos sincronizados, Lexical, rascunhos/versões, preview autenticado e revalidação por slug. Para vibe coding isso é ruim: o feedback demora, muitas camadas ficam acopladas e o mantenedor não consegue ver nem aprovar o produto cedo.

A nova ordem é: **primeiro o visual e as ferramentas do produto, com dados fictícios; depois conteúdo real por um CMS mínimo; só então a operação de conteúdo completa e o endurecimento técnico.**

Isso não adia o piso de segurança. Continuam valendo desde sempre: respostas do Raio-X nunca saem do aparelho, leitura pública só de conteúdo publicado, migrações versionadas, segredos apenas em variáveis de ambiente, acessibilidade, e as regras de Git/PR de `AGENTS.md`.

## Princípios de vibe coding

1. **Cada issue entrega algo que dá para ver e clicar.** Nada de issue "só de banco" ou "só de camada".
2. **Fatias verticais e pequenas.** Uma issue deve caber em uma sessão de trabalho e gerar um diff revisável.
3. **Dados fictícios antes de CMS.** Telas e fluxos são validados primeiro com dados fictícios; o CMS só entra quando já sabemos o que precisa ser editado.
4. **Mock isolado.** Conteúdo fictício vive em `src/conteudo-demo/` e só é importado por `src/app/(frontend)/(jornada)/` (rotas públicas promovidas com dados de demonstração até a Fase 4, por decisão do mantenedor enquanto o site não é anunciado) e por `src/app/(frontend)/laboratorio/`, vitrine restrita a admin, com 404 em produção e `noindex`. Nunca em queries, cache, metadados ou módulos puros (`lib/raio-x`, `lib/progresso`). Há teste estático de isolamento.
5. **Uma fonte de tipos para o conteúdo.** `src/lib/conteudo/tipos.ts` define o formato público (capítulo, tópico etc.) usado pelos componentes; a fonte (demo ou CMS) é trocada sem reescrever a UI.
6. **Guardrails explícitos em cada issue.** A issue diz o que **não** fazer naquela fase para o agente não adiantar infraestrutura sozinho.
7. **Prova visual.** Toda entrega visual registra screenshots em 360 px e desktop (e teclado/foco quando houver interação).
8. **Ferramentas enxutas.** O laboratório é o "Storybook leve". Não instalar Storybook, kit de UI pesado nem biblioteca de componentes sem necessidade real; usar HTML semântico + tokens, e só adicionar primitiva headless se algum componente exigir.
9. **Decisões do mantenedor registradas.** Escolhas de visual, tom e ferramentas ficam em `docs/DIRECAO-VISUAL.md`, não só na conversa.

## Visão geral das fases

| Fase  | Nome                                                                 | Resultado visível                                                                                                                                         | Fora de escopo                                                                         |
| ----- | -------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| **1** | Plataforma e corte vertical (**concluída**)                          | Base em produção                                                                                                                                          | —                                                                                      |
| **2** | Laboratório visual e ferramentas (**implementada**)                  | Direção visual aprovada, tokens, kit de componentes e mapa de telas/ferramentas do MVP em `/laboratorio` (vitrine restrita a admin)                       | Schema, migrações, CMS novo, preview, revalidação                                      |
| **3** | Jornada navegável com dados fictícios (**promovida à raiz pública**) | Leitura, Raio-X, plano pessoal, progresso, emergência, privacidade e apoio navegáveis em `/` com dados fictícios; `/admin` reconstruído no design do site | Banco, CMS, login de leitor, dados reais                                               |
| **4** | Conteúdo real mínimo (piloto)                                        | `Capitulos` enxuto no `/admin`, rotas públicas já promovidas lendo do CMS e primeiro capítulo publicado pela pessoa escritora                             | Rascunhos/versões, Lexical completo, preview, coleção de tópicos, revalidação por slug |
| **5** | Operação de conteúdo completa                                        | Rascunhos/versões, blocos do editor, preview autenticado, tópicos sincronizados, emergência no CMS, revalidação por slug e guia final                     | Endurecimento de lançamento                                                            |
| **6** | Endurecimento e lançamento                                           | Acessibilidade, desempenho, SEO, privacidade/segurança, E2E/visual, operação e checklist de lançamento                                                    | Novas features                                                                         |

**Produção de conteúdo** não é mais uma fase no fim: começa como piloto na Fase 4 e corre em paralelo às Fases 5 e 6.

## Fase 2 — Laboratório visual e ferramentas

**Objetivo:** definir como o Manual do BEM parece, se comporta e quais ferramentas oferece, sem tocar em banco nem CMS.

Entregáveis:

- Rota `src/app/(frontend)/laboratorio/` fora da navegação pública, com `notFound()` quando `APP_ENV=prod`, `noindex` e sem entrada em sitemap/robots. Em `dev` e `preview` serve para iterar e mostrar ao mantenedor; desde a v5 é restrita a admin (sem login → `/admin/login`; editor → 404).
- Dados fictícios isolados em `src/conteudo-demo/` e tipos públicos de conteúdo em `src/lib/conteudo/tipos.ts`, sem dependência do Payload.
- Tokens em `src/styles/globals.css` validados/evoluídos (paleta, tipografia, escala, espaçamento, raios, estados, foco) e kit inicial em `src/components/`: shell, navegação, botões/links, cartões, tipografia de leitura, blocos "Faça agora"/"Atenção"/"Saiba mais", alerta de emergência e campos do Raio-X.
- `docs/DIRECAO-VISUAL.md`: direção visual aprovada, tom de voz, inventário das ferramentas do MVP (Raio-X, manual pessoal, progresso, emergência e o que mais for aprovado) e o que fica explicitamente de fora.
- Fluxo de verificação visual: screenshots em 360 px e desktop pelo navegador; Vitest apenas para lógica pura.

Guardrails: nenhuma mudança de schema, migração, coleção, global, hook ou integração; nenhuma dependência de UI pesada; dados fictícios só em `(jornada)`/`laboratorio` (na Fase 2, apenas laboratório).

## Fase 3 — Jornada navegável com dados fictícios

**Objetivo:** percorrer a experiência completa com dados fictícios, com os mesmos componentes que depois receberão o CMS. A implementação foi promovida às rotas públicas na raiz (route group `(jornada)`) com dados de demonstração e o `/admin` foi reconstruído no design do site; o laboratório ficou restrito a admin.

Fatias:

- **3.1 Leitura:** início, catálogo/manual e capítulo-exemplo, com estados vazio, erro e carregando.
- **3.2 Raio-X:** perguntas progressivas, consentimento, `src/lib/raio-x/topicos.ts` puro, perfil, motor `recomendar()` com testes e armazenamento local versionado. Nenhuma resposta em rede.
- **3.3 Experiência personalizada:** plano/manual pessoal, progresso, página de emergência com canais fictícios e página de privacidade com "Apagar meus dados".

Critério de saída: percorrer no celular (360 px) da chegada ao plano pessoal e ao capítulo, sem banco nem CMS, com screenshots aprovados e dados fictícios isolados em `src/conteudo-demo/` (permitido apenas em `(jornada)` e `laboratorio`).

Guardrails: sem banco, CMS, login de leitor ou chamadas de rede com dados do perfil. As rotas públicas da jornada já existem com dados fictícios de demonstração (decisão do mantenedor enquanto o site não é anunciado); `/admin` não é login de leitor.

## Fase 4 — Conteúdo real mínimo (piloto)

**Objetivo:** a pessoa escritora consegue publicar um capítulo real e o site público exibe esse conteúdo.

Entregáveis:

- Coleção `Capitulos` enxuta: título, slug, resumo, eixo, tópicos (seleção a partir da lista canônica pura), tempo de leitura, capa, corpo em blocos simples (parágrafo e destaque), fontes oficiais, data de revisão e campo "publicado". Sem rascunhos/versões nem blocos customizados de Lexical.
- Queries públicas com o cache/TTL já existente e regra de somente publicados. Sem hooks de revalidação nesta fase (atraso de até 5 minutos é aceitável no piloto).
- Trocar a fonte fictícia nas rotas públicas já promovidas (`/`, `/manual`, `/capitulos/[slug]`, `/raio-x`, `/meu-manual`, `/progresso`, `/emergencia`, `/privacidade`, `/sobre`, `/duvidas`, `/configuracoes`) pelas queries públicas, removendo a dependência de `src/conteudo-demo/` nessas rotas.
- `docs/GUIA-DE-CONTEUDO.md` v0 e um capítulo-exemplo real semeado; a pessoa escritora começa o piloto.

Guardrails: sem coleção `Topicos`, preview ou `PaginaEmergencia` no CMS ainda (a página de emergência pode nascer com conteúdo versionado no código até a Fase 5); sem instalar Lexical com blocos customizados; migração versionada e regras de acesso público continuam obrigatórias.

## Fase 5 — Operação de conteúdo completa

**Objetivo:** completar o CMS e a operação de conteúdo sobre telas já validadas (retoma o escopo da antiga Fase 2).

Entregáveis:

- `Topicos` com coleção, sync idempotente e teste de contrato; `src/lib/raio-x/topicos.ts` segue como única fonte de slugs.
- `Capitulos` com rascunhos/versões, Lexical e blocos `FacaAgora`, `Atencao`, `SaibaMais` (migração aditiva sobre o schema mínimo).
- `/preview` com Draft Mode autenticado e reconferência de sessão; `PaginaEmergencia` no CMS.
- Eventos de revalidação para capítulos, tópicos e emergência, com templates fixos no servidor e corpo Zod estrito (sem tags/paths arbitrários do cliente).
- Guia da pessoa escritora completo e treinamento; produção de conteúdo segue em paralelo.

Guardrails: respeitar `AGENTS.md` seções 3, 4 e 5 (revalidação, migrações, rascunhos/preview); rascunho nunca vaza para leitura pública.

## Fase 6 — Endurecimento e lançamento

**Objetivo:** deixar o produto pronto para uso público com qualidade e operação seguras.

Entregáveis:

- Acessibilidade e navegação por teclado, desempenho em celular real, SEO/OG/sitemap/404, estados de erro.
- Revisão de privacidade e da aba Rede, headers de segurança, testes E2E e de regressão visual (Playwright entra aqui).
- Backup/restauração, observabilidade mínima, analytics sem cookies (opcional) e checklist de lançamento.
- `publicar-verificar` atualizada com o checklist final.

## Modelo de issue (uma fatia visível)

```markdown
## Objetivo

O que a pessoa vai conseguir ver/fazer ao final, em uma frase.

## Prompt inicial

Texto curto que o mantenedor pode colar em uma nova sessão do Claude Code.

## Escopo

- [ ] ...
- [ ] ...

## Fora de escopo (não fazer nesta issue)

- ...

## Critérios de aceite

- [ ] Prova visual: screenshot em 360 px e desktop (quando aplicável)
- [ ] `npm run lint`, `npm run typecheck`, `npm test` e `npm run build` verdes (quando houver código)
- [ ] Documentos/skills atualizados se a regra ou arquitetura mudar
```

## Ordem das issues

- **F2:** laboratório + identidade/tokens/kit; mapa de telas e ferramentas do MVP + fluxo de verificação visual.
- **F3:** leitura; Raio-X + motor + armazenamento local; experiência personalizada/emergência/privacidade; promoção às rotas públicas com dados fictícios, `/laboratorio` restrito a admin, `/admin` reconstruído no design do site e seção `ADMIN` na sidebar.
- **F4:** `Capitulos` mínimo + troca da fonte fictícia pelas queries do CMS nas rotas públicas; guia v0 + capítulo piloto.
- **F5:** tópicos (sync/contrato); capítulos completo (Lexical/blocos/rascunhos/versões); preview + revalidação por slug; emergência no CMS + guia final.
- **F6:** acessibilidade/desempenho/SEO; privacidade/segurança/E2E/visual; operação e checklist de lançamento.
