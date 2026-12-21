---
name: design-ui
description: Usar ao criar ou ajustar layout, componentes, tokens, tema escuro, responsividade mobile-first, imagens e acessibilidade do Manual do BEM.
---

# Skill: design e UI (mobile-first, dark mode, acessibilidade)

## Quando usar

Qualquer mudança visual: páginas, componentes, layout, tokens de cor/tipografia, imagens, estados de foco, contraste, textos longos e navegação por teclado.

## Princípios

- **Mobile-first a partir de 360 px**; coluna de leitura única com largura máxima confortável (`max-w-2xl` é a referência inicial).
- **Tema escuro como padrão**. Tokens ficam em `src/styles/globals.css` via `@theme` do Tailwind 4 (`--color-fundo`, `--color-superficie`, `--color-borda`, `--color-texto`, `--color-texto-suave`, `--color-destaque`, `--color-alerta` etc.). Não espalhe cores hexadecimais cruas pelos componentes sem necessidade.
- **Contraste WCAG AA:** texto principal e secundário legíveis sobre o fundo escuro; não use `texto-suave` para blocos muito pequenos sem checar contraste.
- **Alvos de toque ≥ 44 px**, foco visível (`:focus-visible` com `outline` de destaque), navegação completa por teclado, hierarquia correta de headings (`h1` único por página).
- **Tipografia:** fontes do sistema (sem download pesado), texto base 16–18 px, linha confortável (`leading-relaxed`), `text-balance` em títulos e `text-pretty` em textos.
- **Conteúdo escaneável:** parágrafos curtos (2–3 linhas), listas, blocos de ação "Faça agora", alertas "Atenção" e "Saiba mais". Público lê no ônibus, com pouca energia e possível esgotamento mental.
- **Imagens:** sempre `next/image` com `alt` vindo do CMS (nunca decorativo se transmite informação), variantes WebP (`miniatura`, `cartao`, `capa`), `sizes` adequado e dimensões explícitas ou aspecto fixo. Evite layout shift.
- **Ícones:** SVG inline, decorativos com `aria-hidden="true"`, com rótulo quando clicáveis.
- **JavaScript no cliente:** mínimo. Páginas de capítulos são componentes de servidor; JS fica para quiz, progresso e limpeza de dados.
- **Acessibilidade de emergência:** alertas com contraste alto, sem depender só de cor, texto claro e links oficiais acessíveis.

## Componentes e tokens

- Layout público em `src/app/(frontend)/layout.tsx` (html `lang="pt-BR"`, metadata via `getConfiguracoesSite`).
- Página inicial mínima em `src/app/(frontend)/page.tsx`.
- **Laboratório visual (Fases 2–3):** `src/app/(frontend)/laboratorio/` é a rota para validar tokens, componentes e telas com dados fictícios antes de promover para as rotas reais. Fica fora da navegação pública, com `notFound()` quando `APP_ENV=prod`, `noindex` e fora de sitemap/robots. Os dados fictícios ficam em `src/conteudo-demo/` e só podem ser importados pelo laboratório.
- **Direção visual:** decisões de paleta, tipografia, tom, mapa de telas e ferramentas do MVP ficam em `docs/DIRECAO-VISUAL.md` (criado e mantido na Fase 2). A identidade atual é ponto de partida a validar, não algo fechado.
- **Reaproveitamento:** componentes em `src/components/` recebem dados via props usando os tipos públicos de `src/lib/conteudo/tipos.ts`; o mesmo componente deve servir ao laboratório (fonte fictícia) e às rotas reais (fonte CMS).
- **Ferramentas:** o laboratório é o "Storybook leve". Não instalar Storybook, kit de UI pesado nem biblioteca de componentes sem necessidade real; usar HTML semântico + tokens e só adicionar primitiva headless se algum componente exigir.
- Nas fases seguintes: `src/components/` (layout, cartões, alerta de emergência, quiz, progresso, blocos do editor).

## Fluxo de verificação visual

1. Alterar/validar no laboratório primeiro (dados fictícios).
2. Tirar screenshots em 360 px e em desktop pelo navegador e conferir com o mantenedor.
3. Só depois promover para as rotas reais.
4. Registrar decisões e exceções em `docs/DIRECAO-VISUAL.md`.

## Checklist

- [ ] Testado em 360 px de largura (emulação mobile) e em desktop, com screenshots.
- [ ] Contraste e foco visível conferidos; navegação por teclado funciona.
- [ ] Nenhuma imagem sem `alt`; nenhum texto essencial dentro de imagem.
- [ ] `prefers-reduced-motion` respeitado em animações, se houver.
- [ ] Nenhum dado fictício fora de `/laboratorio`; guarda de produção (`APP_ENV=prod` → 404) conferida.
- [ ] `npm run lint`, `npm run typecheck` e `npm run build` verdes.
- [ ] `AGENTS.md`, `README.md` e `docs/DIRECAO-VISUAL.md` atualizados se tokens/estrutura/decisão visual mudarem.
