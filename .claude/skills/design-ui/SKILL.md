---
name: design-ui
description: Usar ao criar ou ajustar layout, componentes, tokens, tema claro monocromático, barra lateral, cantos retos, responsividade mobile-first, imagens e acessibilidade do Manual do BEM.
---

# Skill: design e UI (mobile-first, monocromo claro, acessibilidade)

## Quando usar

Qualquer mudança visual: páginas, componentes, layout, tokens de cor/tipografia, imagens, estados de foco, contraste, textos longos e navegação por teclado.

## Princípios

- **Mobile-first a partir de 360 px**; coluna de leitura única com largura máxima confortável (`max-w-2xl` é a referência inicial).
- **Tema claro monocromático como padrão** (v4): do branco ao preto, zero cor, sem modo escuro nem alternância (`color-scheme: light`, `theme-color #ffffff`). Tokens ficam em `src/styles/globals.css` via `@theme` do Tailwind 4 (`--color-fundo`, `--color-superficie`, `--color-superficie-alta`, `--color-borda`, `--color-borda-forte`, `--color-texto`, `--color-texto-suave`, `--color-destaque`, `--color-alerta`, `--color-emergencia` etc.). Não espalhe cores hexadecimais cruas pelos componentes sem necessidade.
- **Janelas pontiagudas e minimalistas:** `--radius-cartao` e `--radius-controle` são `0`; não use `rounded-*`, sombras ou curvas grandes (cartões, botões, selos, campos, barras de progresso, marcas). Superfícies planas separadas por borda fina (1 px; 2 px em cartões de destaque).
- **Contraste WCAG AA:** texto principal e secundário legíveis sobre fundo branco; `texto-suave` (`#525252`) atinge 7,8:1 no fundo e 7,1:1 em `superficie-alta`. Controles interativos usam `borda-forte` (`#525252`, 7,8:1); `borda` é para divisores decorativos.
- **Alvos de toque ≥ 44 px**, foco visível (`:focus-visible` com `outline` preto sem raio), navegação completa por teclado, hierarquia correta de headings (`h1` único por página).
- **Tipografia:** fontes do sistema (sem download pesado), texto base 16–18 px, linha confortável (`leading-relaxed`), `text-balance` em títulos e `text-pretty` em textos.
- **Conteúdo escaneável:** parágrafos curtos (2–3 linhas), listas, blocos de ação "Faça agora", alertas "Atenção" e "Saiba mais". Público lê no ônibus, com pouca energia e possível esgotamento mental.
- **Imagens:** sempre `next/image` com `alt` vindo do CMS (nunca decorativo se transmite informação), variantes WebP (`miniatura`, `cartao`, `capa`), `sizes` adequado e dimensões explícitas ou aspecto fixo. Evite layout shift.
- **Ícones:** SVG inline, decorativos com `aria-hidden="true"`, com rótulo quando clicáveis.
- **JavaScript no cliente:** mínimo. Páginas de capítulos são componentes de servidor; JS fica para quiz, progresso, barra lateral e limpeza de dados.
- **Acessibilidade de emergência sem cor:** emergência usa bloco invertido (fundo preto, texto branco, borda grossa, ícone, selo "Emergência" e canais); atenção usa fundo cinza-claro, borda esquerda preta de 4 px e ícone. Nunca depender de matiz ou só de cor.

## Componentes e tokens

- Layout público em `src/app/(frontend)/layout.tsx` (html `lang="pt-BR"`, metadata via `getConfiguracoesSite`).
- Página inicial mínima em `src/app/(frontend)/page.tsx`.
- **Laboratório visual (Fases 2–3):** `src/app/(frontend)/laboratorio/` é a rota para validar tokens, componentes e telas com dados fictícios antes de promover para as rotas reais. Fica fora da navegação pública, com `notFound()` quando `APP_ENV=prod`, `noindex` e fora de sitemap/robots. Os dados fictícios ficam em `src/conteudo-demo/` e só podem ser importados pelo laboratório. O índice da página fica em `/laboratorio#mapa`.
- **Jornada adaptativa no laboratório (Fase 3):** `/laboratorio/jornada` (e subrotas `manual`, `capitulos/[slug]`, `raio-x`, `meu-manual`, `progresso`, `emergencia`, `privacidade`, além das telas de apoio `sobre`, `duvidas`, `configuracoes`) traz as 8 telas navegáveis + 3 de apoio com dados fictícios, layout aninhado com a mesma guarda de produção e `noindex/nofollow`. A moldura é `ShellPagina` com `secoesNavegacao={SECOES_NAVEGACAO_JORNADA_DEMO}` e `itensRodape={RODAPE_JORNADA_DEMO}`; `BarraLateral` (`'use client'`) é fixa de 264 px no desktop e gaveta em `<dialog>` no mobile (botão "Menu", `aria-expanded`/`aria-controls`, `Esc`, backdrop, foco de volta ao botão, fecha ao navegar). O item ativo usa `usePathname()` e `aria-current="page"`. Telas com perfil usam o contexto `SessaoJornadaProvider`; trechos condicionais ativos aparecem com `Selo variante="destaque"` "Para você"; `ApagarDadosJornada` é reutilizado em Privacidade e Configurações. O fluxograma e o contrato de cada tela estão em `docs/FLUXO-ADAPTATIVO.md` (seções 3 e 8). O restante da vitrine de `/laboratorio` continua sem filtragem de perfil.
- **Direção visual:** decisões de paleta, tipografia, tom, mapa de telas e ferramentas do MVP ficam em `docs/DIRECAO-VISUAL.md` (criado e mantido na Fase 2; seções 8–11 trazem mapa de telas, inventário do MVP, fluxo de verificação e pendências). A identidade atual é a direção “Monocromo claro” (v4), ainda sujeita à validação visual do mantenedor.
- **Reaproveitamento:** componentes em `src/components/` recebem dados via props usando os tipos públicos de `src/lib/conteudo/tipos.ts`; o mesmo componente deve servir ao laboratório (fonte fictícia) e às rotas reais (fonte CMS).
- **Ferramentas do MVP:** Raio-X progressivo, manual pessoal, catálogo/manual, leitura de capítulo, progresso local, emergência e privacidade/apagar dados. Login, busca, comunidade, simuladores, IA, pagamentos, analytics com cookies e PWA ficam fora do MVP; consulte a seção 9 de `docs/DIRECAO-VISUAL.md` antes de adicionar ferramenta.
- **Ferramentas de desenvolvimento:** o laboratório é o "Storybook leve". Não instalar Storybook, kit de UI pesado nem biblioteca de componentes sem necessidade real; usar HTML semântico + tokens e só adicionar primitiva headless se algum componente exigir. No VS Code, `.vscode/` recomenda e configura Tailwind CSS IntelliSense (aponta para `src/styles/globals.css`) para autocompletar classes e visualizar as cores dos tokens.
- Nas fases seguintes: `src/components/` (layout, cartões, alerta de emergência, quiz, progresso, blocos do editor).

## Fluxo de verificação visual

1. Alterar/validar no laboratório primeiro (dados fictícios) com `npm run dev` e abrir `/laboratorio` (ou a tela da jornada em `/laboratorio/jornada`). Na jornada, percorrer também os estados sem perfil, com perfil salvo, sem salvar, emergência e sem `localStorage`.
2. Capturar screenshots de página inteira em **360 × 800 px** e **1280 × 900 px** (opcional 390 × 844 px); anexar à issue/PR ou mostrar ao mantenedor — não commitar imagens no repositório.
3. Conferir tema claro monocromático (zero cor, sem curvas grandes nem sombras), barra lateral com item ativo correto e gaveta mobile, contraste, foco visível, teclado (`Tab`, `Enter`/`Espaço`, setas em rádio, "Pular para o conteúdo", `Esc` na gaveta), estados vazio/erro/carregando/selecionado/desabilitado, `prefers-reduced-motion` e ausência de rolagem horizontal em 360 px.
4. Conferir o console: sem erros de aplicação (avisos de fallback de banco em local sem banco são esperados).
5. Mostrar as evidências ao mantenedor e só então promover para as rotas reais; registrar decisões/ajustes em `docs/DIRECAO-VISUAL.md`.
6. Na Fase 6, a regressão visual passa a ser automatizada com Playwright; até lá a verificação é manual por screenshots e Vitest cobre só lógica pura.

## Checklist

- [ ] Testado em 360 px de largura (emulação mobile) e em desktop, com screenshots.
- [ ] Tema claro monocromático sem resquício de cor, modo escuro, `rounded-*`, curvas grandes ou sombras; barra lateral/gaveta mobile funcionando com teclado.
- [ ] Contraste e foco visível conferidos; navegação por teclado funciona.
- [ ] Nenhuma imagem sem `alt`; nenhum texto essencial dentro de imagem.
- [ ] `prefers-reduced-motion` respeitado em animações, se houver.
- [ ] Nenhum dado fictício fora de `/laboratorio` (incluindo `/laboratorio/jornada/*`); guarda de produção (`APP_ENV=prod` → 404), `noindex/nofollow` e isolamento de `src/conteudo-demo/` conferidos.
- [ ] Nenhuma resposta de Raio-X, progresso ou dado pessoal sai do aparelho.
- [ ] `npm run lint`, `npm run typecheck`, `npm test` e `npm run build` verdes.
- [ ] `AGENTS.md`, `README.md` e `docs/DIRECAO-VISUAL.md` atualizados se tokens/estrutura/decisão visual mudarem.
