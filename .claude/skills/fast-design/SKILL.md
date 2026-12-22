---
name: fast-design
description: Ativar com a mensagem "ativar fast design". Sobe o npm run dev, abre o Onlook com o projeto e mantém o restante da conversa em iteração rápida de layout/estética, sem rodar a suíte completa a cada tweak. Encerrar com "fecha essa etapa".
---

# Skill: fast design (iteração rápida de layout e estética)

## Quando usar

Quando o mantenedor digitar **apenas** `ativar fast design` (sem barra). O agente deve carregar esta skill e executar a ativação imediatamente, sem pedir confirmação.

## Ativação (mensagem `ativar fast design`)

1. **Dev server:** verificar se `http://localhost:3000` já responde (`curl -s -o /dev/null -w "%{http_code}" http://localhost:3000`, esperando `200`). Se não responder, subir `npm run dev` em background e aguardar ficar pronto — nunca iniciar um segundo servidor se a porta já estiver ativa.
2. **Onlook:** conferir se o Onlook está aberto e com o projeto pelo MCP (`mcp__onlook__list_projects` / `mcp__onlook__list_frames`). Se o app não estiver aberto, iniciar `C:\Users\Maru\AppData\Local\Programs\Onlook\Onlook.exe` passando a pasta do projeto (`C:\Users\Maru\Documents\Manual-do-BEM\manual-do-bem`); se o MCP estiver disponível, também pode usar `open_folder` com o caminho absoluto do projeto.
   - **Reconexão automática do MCP:** se os tools `mcp__onlook__*` não estiverem carregados/respondendo (`ECONNREFUSED` etc.), reconectar sozinho, sem esperar pedido do mantenedor: garantir que o app Onlook está aberto (o servidor HTTP fica em `http://127.0.0.1:47820/mcp`), aguardar a porta `47820` aceitar conexão (`Get-NetTCPConnection -LocalPort 47820`) e então reexecutar a descoberta dos tools do Onlook via `ToolSearch` (`mcp__onlook__list_projects`, `mcp__onlook__list_frames`). Se o harness ainda marcar o servidor como desconectado, executar/acionar o reconnect do `/mcp` do Onlook automaticamente (sem pedir ao usuário) e tentar novamente a descoberta. Só avisar o mantenedor se, mesmo após o reconnect automático, o MCP continuar indisponível. Nunca controlar a janela do Onlook por cliques de tela.
3. **Conferir frames:** usar `list_frames` e, se necessário, `capture_frame` para confirmar que os frames principais carregaram antes de tratar o primeiro pedido visual.

## Modo fast design

A ativação vale para o restante da conversa (em uma nova conversa, digitar `ativar fast design` novamente). A partir daí, cada mensagem é tratada como ajuste rápido de layout/estética:

- Interpretar o brief em linguagem de direção de arte, editar diretamente os arquivos envolvidos e conferir visualmente no Onlook/dev server.
- **Não rodar** `npm run lint`, `npm run typecheck`, `npm test` nem `npm run build` a cada tweak; não revisar o repositório inteiro nem abrir revisão formal.
- Responder em 2–3 linhas, sem pedir “posso prosseguir?” para mudanças pequenas.
- Manter o escopo visual: tokens/estilos em `src/styles/` (`globals.css`, `barra-lateral.css`, `payload-admin.css`, `laboratorio-admin.css`) e componentes de tela/estrutura em `src/components/`. Não refatorar arquitetura, schema, regras de negócio ou privacidade durante o modo rápido.
- Regras visuais continuam obrigatórias: mobile-first a partir de 360 px, tema claro monocromático (zero cor), cantos retos, sem sombras, contraste WCAG AA, alvos de toque ≥ 44 px, `alt` obrigatório em toda mídia e nada de modo escuro.
- As regras invioláveis do `AGENTS.md` continuam valendo (sem `git push` para `main`, sem abrir/mesclar PR automaticamente, sem dados sensíveis, sem segredos). Commit só se o mantenedor pedir.
- **Onlook e HMR:** se um frame mostrar layout antigo depois de uma edição, recarregar o frame (`location.reload()` via `evaluate_in_frame`). Se o CSS/JS servido pelo dev server estiver defasado, limpar `.next/dev` e reiniciar `npm run dev` (em background), sem duplicar processos. Se o MCP do Onlook cair no meio da conversa, reconectar automaticamente (app aberto → porta `47820` ativa → descoberta dos tools via `ToolSearch` → reconnect do `/mcp` se necessário) antes de seguir.

## Fechamento (mensagem `fecha essa etapa`)

Ao receber `fecha essa etapa`, sair do modo rápido:

1. Rodar `npm run lint`, `npm run typecheck`, `npm test` e `npm run build`, corrigindo o que falhar.
2. Atualizar a documentação e a skill correspondentes se a mudança tiver alterado regra, fluxo, arquitetura ou decisão visual (`README.md`, `AGENTS.md`, `docs/DIRECAO-VISUAL.md`, `.claude/skills/`).
3. Relatar o resultado de forma objetiva.

## Checklist

- [ ] `npm run dev` ativo em `http://localhost:3000` (sem duplicar).
- [ ] Onlook aberto com o projeto do Manual do BEM e frames carregados.
- [ ] Modo fast design ativado para o restante da conversa.
- [ ] Ao fechar: `lint`, `typecheck`, `test` e `build` verdes; docs/skills atualizados se necessário.
