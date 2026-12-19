---
name: raio-x
description: Usar ao criar ou alterar perguntas, perfil, tópicos, regras do motor de recomendação do Raio-X, armazenamento local ou testes de privacidade.
---

# Skill: Raio-X (perguntas, perfil, motor e privacidade)

## Quando usar

Tarefas sobre o questionário progressivo, o perfil do leitor, o catálogo de tópicos, o motor `recomendar(perfil, catalogoCapitulos, topicos)`, armazenamento em `localStorage` e progresso de leitura.

## Regras invioláveis

- **Respostas nunca saem do aparelho.** Nunca enviar perfil, respostas ou progresso para servidor, Neon, logs ou analytics.
- Consentimento explícito antes de gravar em `localStorage`; se recusar, guardar só em memória. Botão "Apagar meus dados" remove tudo. JSON inválido ou versão antiga volta ao padrão sem quebrar.
- `src/lib/raio-x/topicos.ts` (Fase 2) é **100% puro**: sem `fs`, sem `payload`, sem variáveis de ambiente. Contém `TOPICOS as const` e o tipo `TopicoSlug`; é a única fonte de slugs.
- O servidor entrega apenas o catálogo público de capítulos publicados (slug, título, resumo, eixo, tópicos, tempo de leitura). O perfil é combinado com o catálogo no navegador.
- Qualquer sinal de emergência tem prioridade absoluta: alerta com canais oficiais + capítulo de socorro no topo, independente das demais respostas.
- Motor é função pura `recomendar(...)` devolvendo `alertas`, `prioridades`, `trilha` e `motivos`. Nada de condições espalhadas pelos componentes. Sempre mostrar o motivo ("Recomendado porque você disse que...").
- Tolerância a falhas: tópico sem capítulo publicado não gera indicação; slug desconhecido no catálogo é ignorado; sempre existe trilha geral de fallback; perfil vazio devolve trilha geral.
- Tom respeitoso, sem julgamento moral e sem promessas de enriquecimento. Deixar claro que é conteúdo educativo e não substitui CRAS, Defensoria, Procon, saúde ou emergência.
- Só entra pergunta que muda alguma recomendação. Perguntas opcionais, progressivas, em etapas (Agora → Sua situação → Armadilhas e rumo).

## Estrutura planejada

```text
src/lib/raio-x/
  topicos.ts        # puro: slugs canônicos
  perguntas.ts      # definição das perguntas e opções
  perfil.ts         # tipo Perfil, validação/normalização
  motor.ts          # recomendar(perfil, catalogo, topicos)
  motor.test.ts     # testes unitários
  armazenamento.ts  # localStorage versionado + consentimento
src/lib/progresso/  # progresso de capítulos no aparelho
```

## Ao adicionar pergunta, tópico ou regra

1. Verifique se a pergunta realmente muda uma recomendação e documente o motivo.
2. Se criar tópico: adicionar em `TOPICOS` (puro) e rodar o sync/contrato do CMS na Fase 2.
3. Atualizar o motor com testes: perfil vazio, emergência, prioridades (dívida, bets, benefícios), tópico sem capítulo, slug desconhecido, JSON inválido no armazenamento, respostas sem consentimento.
4. Confirmar na aba Rede do navegador que nenhuma resposta aparece em requisições ou URLs.

## Checklist

- [ ] Testes Vitest do motor e do armazenamento passando.
- [ ] Nenhum import de `fs`, `payload` ou `process.env` em `topicos.ts`.
- [ ] Nenhuma chamada de rede com dados do perfil.
- [ ] `AGENTS.md` e `README.md` atualizados quando regra/tópico mudar.
