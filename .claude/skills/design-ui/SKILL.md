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
- Nas próximas fases: `src/components/` (layout, cartões, alerta de emergência, quiz, progresso, blocos do editor).

## Checklist

- [ ] Testado em 360 px de largura (emulação mobile) e em desktop.
- [ ] Contraste e foco visível conferidos; navegação por teclado funciona.
- [ ] Nenhuma imagem sem `alt`; nenhum texto essencial dentro de imagem.
- [ ] `prefers-reduced-motion` respeitado em animações, se houver.
- [ ] `npm run lint`, `npm run typecheck` e `npm run build` verdes.
- [ ] `AGENTS.md` e `README.md` atualizados se tokens/estrutura mudarem.
