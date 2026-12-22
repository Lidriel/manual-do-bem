---
name: raio-x
description: Usar ao criar ou alterar perguntas, perfil, tópicos, regras do motor de recomendação do Raio-X, armazenamento local ou testes de privacidade.
---

# Skill: Raio-X (perguntas, perfil, motor e privacidade)

## Quando usar

Tarefas sobre o questionário progressivo, o perfil do leitor, o catálogo de tópicos, o motor `recomendar(perfil, catalogo)`, blocos condicionais por perfil, armazenamento em `localStorage` e progresso de leitura. O mapa completo (fluxogramas, catálogo N01–N28, regras R0–R8, contrato das telas) está em `docs/FLUXO-ADAPTATIVO.md` — consulte antes de mudar regra, pergunta ou tópico e atualize-o junto.

## Regras invioláveis

- **Respostas nunca saem do aparelho.** Nunca enviar perfil, respostas ou progresso para servidor, Neon, logs ou analytics; nunca colocar em URL, query string ou cookie.
- Consentimento explícito antes de gravar em `localStorage`; se recusar, guardar só em memória (`SessaoJornadaProvider`). Botão "Apagar meus dados" remove tudo. JSON inválido ou versão antiga volta ao padrão sem quebrar; falha de storage nunca lança.
- Todos os módulos de `src/lib/raio-x/` e `src/lib/progresso/` são **puros**: sem `fs`, sem `payload`, sem `process.env`, sem rede. `topicos.ts` é a única fonte de slugs (`TOPICOS as const` + `TopicoSlug`; 28 tópicos; N26–N28 = horizonte 5 pós-MVP).
- Estado atual (Fase 4): as telas vivem nas rotas públicas na raiz (`src/app/(frontend)/(jornada)/`) e leem o catálogo do CMS (`Artigos` publicados via `src/lib/conteudo/queries.ts`); o redirector `/` decide no cliente entre `/bem-vindo` (sem perfil) e `/manual` (com perfil). A vitrine é a view `/admin/laboratorio`, restrita a admin em qualquer ambiente, e é o único importador de `src/conteudo-demo/` dentro de `src/`. Nenhuma resposta sai do aparelho.
- O servidor entrega apenas o catálogo público de capítulos publicados e o conteúdo dos capítulos (com todos os blocos); o perfil é combinado no navegador. Blocos condicionais usam `para?: CondicaoPerfil[]` em `BlocoConteudo` (`src/lib/conteudo/tipos.ts`, import só de tipo); filtragem por `filtrarBlocosPorPerfil` no cliente. Sem perfil: só blocos gerais + convite ao Raio-X.
- Qualquer sinal de emergência tem prioridade absoluta: alerta com canais oficiais + capítulo de socorro no topo, independente das demais respostas; o alerta não depende do catálogo.
- Motor é função pura `recomendar(perfil, catalogo)` devolvendo `{ alertas, prioridades, trilha, motivos }`. Nada de condições espalhadas pelos componentes. Sempre mostrar o motivo ("Por que aparece para você"). Regras e blocos leem apenas as **condições derivadas** (`condicoesDoPerfil`), nunca respostas cruas.
- Regras avaliadas na ordem `R0 → R8`; um cartão por capítulo (tópicos que apontam para o mesmo capítulo unem os motivos); trilha geral `orcamento → direitos-basicos → fundo-de-emergencia` sempre calculada e deduplicada por capítulo.
- Tolerância a falhas: tópico sem capítulo publicado não gera indicação; slug desconhecido no catálogo é ignorado; perfil vazio devolve só trilha geral.
- Tom respeitoso, sem julgamento moral e sem promessas de enriquecimento. Deixar claro que é conteúdo educativo e não substitui CRAS, Defensoria, Procon, saúde ou emergência.
- Só entra pergunta que muda alguma recomendação. Perguntas opcionais, progressivas, em etapas (Agora → Sua situação → Armadilhas e rumo); condicionais só aparecem quando cabem e `limparRespostasInativas` limpa o que deixou de valer.

## Estrutura implementada (Fases 3–4)

```text
src/lib/raio-x/
  topicos.ts        # puro: TOPICOS (28), EIXOS (7), HORIZONTES, helpers
  perguntas.ts      # ETAPAS_RAIO_X (3), PERGUNTAS (21), perguntasAtivas, limparRespostasInativas
  perfil.ts         # Perfil, CONDICOES (38), condicoesDoPerfil, normalizarPerfil, filtrarBlocosPorPerfil
  motor.ts          # REGRAS (R0–R8), TRILHA_GERAL, recomendar(perfil, catalogo)
  armazenamento.ts  # chave manual-do-bem:estado v1, consentimento, StorageLike, criarStorageMemoria
src/lib/progresso/progresso.ts   # lidos, ultimoCapitulo, marcarComoLido etc. (puro)
src/lib/jornada/rotas.ts         # rotas públicas na raiz: / (redirector rotaInicial), /bem-vindo, /manual, /artigos, /artigos/[id], /raio-x, /progresso, /ajuda, /privacidade, /sobre, /duvidas, /configuracoes (ROTAS_JORNADA.artigo(id))
src/components/raio-x/FluxoRaioX.tsx
src/components/jornada/          # SessaoJornadaProvider, Inicio, Manual, LeituraCapituloJornada,
                                 # PainelMeuManual, Progresso, Emergencia, Privacidade, CartaoRecomendado
src/app/(frontend)/(jornada)/    # layout público (SessaoJornadaProvider + ShellPagina + seção ADMIN), redirector / e telas públicas + redirects legados (/meu-manual, /emergencia, /capitulos/[slug])
src/conteudo-demo/               # catálogo fictício (18 capítulos cobrindo 28 tópicos), emergência, mapa, apoio — só LaboratorioAdmin.tsx e seed
tests/raio-x-*.test.ts, tests/jornada-demo.test.ts, tests/isolamento-conteudo-demo.test.ts, tests/conteudo-artigos.test.ts, tests/eventos.test.ts, tests/admin-navegacao.test.ts
```

## Ao adicionar pergunta, tópico, condição ou regra

1. Verifique se a pergunta realmente muda uma recomendação/condição e documente o motivo.
2. Se criar condição: adicionar em `CONDICOES` e derivar em `condicoesDoPerfil`; rótulo em português claro; atualizar a tabela da seção 4.4 de `docs/FLUXO-ADAPTATIVO.md`.
3. Se criar tópico: adicionar em `TOPICOS` (puro) e na tabela da seção 5.1 do documento; cobrir com artigo publicado no CMS (`Artigos`, seleção múltipla de tópicos) e no catálogo semeado; na Fase 5, rodar sync/contrato do CMS (`Topicos`).
4. Se criar regra: inserir em `REGRAS` na posição de prioridade correta, com motivo acolhedor (função quando depender de resposta crua) e linha na seção 6.2 do documento.
5. Atualizar e rodar testes: perfil vazio, emergência, prioridades, dedupe por capítulo, tópico sem capítulo, slug desconhecido, toda pergunta muda algo, todos os `para` válidos, JSON inválido, respostas sem consentimento, isolamento de `conteudo-demo`.
6. Confirmar na aba Rede do navegador que nenhuma resposta aparece em requisições ou URLs, que `/` redireciona para `/bem-vindo` sem perfil e para `/manual` com perfil, e que as telas públicas da jornada (e a vitrine `/admin/laboratorio`, como admin) continuam funcionando.

## Checklist

- [ ] `npm test` passando (motor, perfil, perguntas, armazenamento, demo/CMS, isolamento, rota inicial).
- [ ] Nenhum import de `fs`, `payload`, `process.env` ou rede em `src/lib/raio-x/` e `src/lib/progresso/`.
- [ ] Nenhuma chamada de rede com dados do perfil; `localStorage` só após consentimento.
- [ ] `docs/FLUXO-ADAPTATIVO.md`, `AGENTS.md` e `README.md` atualizados quando regra/tópico/pergunta mudar.
