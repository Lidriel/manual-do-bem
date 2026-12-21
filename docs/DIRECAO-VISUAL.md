# Direção visual — Manual do BEM

> Documento vivo da Fase 2. Registra as decisões visuais, o tom de voz, o kit de componentes, o mapa de telas e o inventário de ferramentas do MVP. A identidade escura com verde-água veio da Fase 1 como **ponto de partida a validar**, não como algo fechado.

**Versão atual:** v1 (F2.1 — laboratório, tokens e kit inicial).
**Onde ver:** `/laboratorio` em desenvolvimento ou preview (em produção responde 404).

## 1. Intenção

O Manual do BEM é um manual de bolso para momentos de aperto e de reconstrução. O visual precisa transmitir **calma, clareza e dignidade**, não a estética de banco ou de app de investimentos. A pessoa lê no celular, muitas vezes cansada, com pouca bateria e internet instável.

Princípios:

1. **Clareza antes de pressa** — uma ideia por bloco, frases curtas, ações que cabem no dia de hoje.
2. **Dignidade no centro** — sem julgamento moral, sem culpa, sem promessa de enriquecimento.
3. **Urgência tem prioridade** — emergência tem bloco e cor próprios e nunca fica escondida no meio do texto.
4. **Toque e leitura confortáveis** — mobile-first a partir de 360 px, alvos ≥ 44 px, texto base 16–18 px, linhas generosas.
5. **Tema escuro como padrão** — conforto visual e economia de bateria; contraste WCAG AA em todo texto e componente interativo.

## 2. Paleta e tokens

Tokens ficam em `src/styles/globals.css` (`@theme`). Componentes usam classes de token; não espalhar cores hexadecimais cruas.

| Papel            | Token                      | Valor     | Uso                                          |
| ---------------- | -------------------------- | --------- | -------------------------------------------- |
| Fundo            | `--color-fundo`            | `#081014` | Fundo geral da página                        |
| Superfície       | `--color-superficie`       | `#111b20` | Cartões e barras                             |
| Superfície alta  | `--color-superficie-alta`  | `#18262c` | Blocos "Saiba mais", estados hover e seleção |
| Borda            | `--color-borda`            | `#273a42` | Divisores e contornos padrão                 |
| Borda forte      | `--color-borda-forte`      | `#3c5660` | Contornos de controles em destaque           |
| Texto            | `--color-texto`            | `#f2f6f4` | Texto principal                              |
| Texto suave      | `--color-texto-suave`      | `#b4c2bd` | Apoio, metadados e legendas                  |
| Destaque         | `--color-destaque`         | `#7ce3c4` | Ações primárias, links e foco                |
| Destaque forte   | `--color-destaque-forte`   | `#4ccba6` | Hover de ação primária                       |
| Destaque suave   | `--color-destaque-suave`   | `#11342c` | Fundo de blocos de ação e seleção            |
| Destaque texto   | `--color-destaque-texto`   | `#03241c` | Texto sobre destaque                         |
| Alerta           | `--color-alerta`           | `#f6c453` | Títulos e ícones de atenção                  |
| Alerta suave     | `--color-alerta-suave`     | `#352812` | Fundo do bloco "Atenção"                     |
| Alerta borda     | `--color-alerta-borda`     | `#6b521d` | Borda do bloco "Atenção"                     |
| Alerta texto     | `--color-alerta-texto`     | `#ffe2a1` | Texto do bloco "Atenção"                     |
| Emergência       | `--color-emergencia`       | `#ff9b8a` | Destaques de urgência e contatos             |
| Emergência suave | `--color-emergencia-suave` | `#3a1815` | Fundo do alerta de emergência                |
| Emergência borda | `--color-emergencia-borda` | `#7a2f27` | Borda do alerta de emergência                |
| Emergência texto | `--color-emergencia-texto` | `#ffd9d2` | Texto do alerta de emergência                |

Regras de cor:

- Verde-água é a cor de ação e orientação; âmbar avisa sem alarmar; coral é reservado para emergência.
- Emergência não depende só de cor: tem ícone, rótulo "Emergência" e texto explicativo.
- Contraste conferido na Fase 2 para texto e estados; qualquer token novo precisa passar por WCAG AA antes de entrar no kit.

## 3. Tipografia

- **Títulos:** pilha serifada do sistema (`--font-titulo`: Iowan Old Style / Palatino / Georgia / Times New Roman). Dá tom de manual editorial e se diferencia de painéis genéricos, sem baixar fontes.
- **Interface e leitura:** pilha sans do sistema (`--font-sans`). Sem download de fontes, bom para internet lenta.
- **Hierarquia:** `h1` único por página, títulos de seção em serifado, corpo em sans com entrelinha 1.7–1.75.
- **Texto base:** 16–18 px; no capítulo, 17 px no celular e 18 px em telas maiores.
- **Títulos longos:** `text-balance`; parágrafos com `text-pretty`.

## 4. Espaçamento, formas e movimento

- Escala de espaçamento do Tailwind (múltiplos de 4 px); blocos de leitura com respiro vertical de 24 px.
- Raios: `--radius-cartao` (18 px) para cartões e alertas; `--radius-controle` (12 px) para botões e campos.
- Sombra de cartão discreta (`--shadow-cartao`), usada só para separar camadas no fundo escuro.
- Transições curtas de cor (150 ms). `prefers-reduced-motion` desliga animações e rolagem suave.
- Container de leitura: `max-w-2xl`; laboratório e telas de catálogo podem usar `max-w-4xl`.

## 5. Kit inicial de componentes (F2.1)

Todos em `src/components/`, recebendo dados via props e usando os tipos de `src/lib/conteudo/tipos.ts`:

- **Estrutura:** `ShellPagina` (link "Pular para o conteúdo", container, rodapé com aviso educativo) e `NavegacaoSite` (marca + links com alvo ≥ 44 px).
- **UI:** `Botao`/`BotaoLink` (primário, secundário, fantasma; estados hover, foco e desabilitado), `Cartao` e `Selo`.
- **Conteúdo:** `BlocoConteudo` (parágrafo, "Faça agora", "Atenção", "Saiba mais"), `FontesOficiais`, `LeituraCapitulo` (cabeçalho, tempo de leitura, data de revisão, tópicos, blocos e fontes) e `CartaoCapitulo`.
- **Emergência:** `AlertaEmergencia` com alto contraste, ícone, rótulo, canais e nota de contexto.
- **Raio-X:** `CampoOpcao` (rádio e checkbox) com cartão clicável, estado selecionado visível sem depender só de cor, foco visível e alvo de toque ≥ 44 px.

Regras:

- HTML semântico + tokens; nenhuma biblioteca de UI pesada, Storybook ou primitiva headless por enquanto.
- Ícones em SVG inline com `aria-hidden="true"` quando decorativos.
- Nenhum texto essencial dentro de imagem; toda mídia futura terá `alt` vindo do conteúdo.
- Componentes de conteúdo não importam Payload, banco ou env; permanecem reaproveitáveis no laboratório e no site.

## 6. Tom de voz

- Fala direta, curta e respeitosa: "Veja o que pode esperar" em vez de "você precisa urgente".
- Explica o porquê sem juridiquês e sem culpar a pessoa.
- Nunca promete enriquecimento, rendimento ou "saída fácil".
- Emergência acolhe e orienta: reconhece a urgência, diz o que fazer agora e indica canais oficiais.
- Deixa claro que é conteúdo educativo e não substitui CRAS, Defensoria, Procon, saúde ou emergência.

## 7. Dados fictícios e laboratório

- Conteúdo de demonstração vive em `src/conteudo-demo/` e só pode ser importado por arquivos de `src/app/(frontend)/laboratorio/`.
- O laboratório fica fora da navegação pública, com `noindex/nofollow` e `notFound()` quando `APP_ENV=prod`.
- Sinais de emergência e fontes nos dados fictícios são marcados como demonstração; nunca usar como orientação real.

## 8. Decisões em aberto (F2.2)

- Mapa completo de telas e estados da jornada.
- Inventário fechado das ferramentas do MVP e do que fica de fora.
- Fluxo de verificação visual por screenshots em 360 px e desktop.
- Ajustes de identidade após revisão do mantenedor no laboratório.
