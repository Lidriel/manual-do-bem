# Manual do BEM

> **BEM** é um trocadilho para **Brasileiro Emergente**. O Manual do BEM é um livro interativo e adaptativo de educação socioeconômica e financeira para brasileiros, no ar em [manualdobem.com.br](https://manualdobem.com.br).

**Estado atual:** Fase 1 concluída e em produção em `https://manualdobem.com.br` (Next.js + Payload CMS + Neon + Vercel Blob). A página mínima antiga da Fase 1 foi excluída. A **Fase 2 — Laboratório visual e ferramentas** virou a view administrativa `/admin/laboratorio` (dados fictícios, tokens, kit inicial, mapa de telas e inventário do MVP), **somente admin em qualquer ambiente** (inclusive produção); `/laboratorio` apenas redireciona para lá. A **Fase 3 — Jornada adaptativa** vive nas rotas públicas da raiz e já lê o **CMS real** (Fase 4): a raiz `/` decide no aparelho entre `/bem-vindo` (sem Raio-X) e `/manual` (com perfil); a navegação usa `/bem-vindo`, `/raio-x`, `/manual`, `/artigos`, `/artigos/[id]`, `/ajuda`, `/sobre`, `/duvidas` e `/configuracoes` (redirecionamentos legados: `/meu-manual` → `/manual`, `/emergencia` → `/ajuda`, `/capitulos/[slug]` → `/artigos/{id}`). Os 18 artigos e as telas de apoio (Ajuda/Emergência, Sobre e Dúvidas) vivem no CMS (`Artigos`, `Ajuda`, `Sobre`, `Duvidas`), com autoria de Lidriel, ID numérico público (`/artigos/1`, `/artigos/2`…) e blocos condicionais `para`; o motor puro e os dados do leitor continuam somente no aparelho. O mapa em fluxograma está em [`docs/FLUXO-ADAPTATIVO.md`](docs/FLUXO-ADAPTATIVO.md). O painel `/admin` foi reconstruído no design monocromático claro do site e reaproveita a **mesma barra lateral** da home, com os atalhos `PAINEL administrativo` (`/admin/painel`), `CONTEÚDOS adaptativos` (`/admin/conteudo`), `LABORATÓRIO` (`/admin/laboratorio`), `painel de USUÁRIOS` (`/admin/usuarios`), `INSTRUÇÕES administrativas` (`/admin/instrucoes`) e `SAIR` (`/admin/sair`) e tipografia de 16 px igual à da home; `Configurações do site` segue oculta no schema apenas para compatibilidade e sairá em um segundo deploy. Veja o roteiro completo em [`docs/ROADMAP.md`](docs/ROADMAP.md) e o estado dos ambientes em [`docs/HANDOFF.md`](docs/HANDOFF.md).

---

## Sumário

- [Documentação de produto](#documentação-de-produto)
- [Arquitetura e stack](#arquitetura-e-stack)
- [Custos, limites gratuitos e fallback para Pro](#custos-limites-gratuitos-e-fallback-para-pro)
- [Rodando localmente](#rodando-localmente)
- [Onlook (edição visual local)](#onlook-edição-visual-local)
- [Variáveis de ambiente](#variáveis-de-ambiente)
- [Scripts](#scripts)
- [Revalidação de cache sem deploy](#revalidação-de-cache-sem-deploy)
- [Migrações, ambientes Neon e contingência do preview](#migrações-ambientes-neon-e-contingência-do-preview)
- [CI, Git e PR](#ci-git-e-pr)
- [Segurança e privacidade](#segurança-e-privacidade)
- [Estrutura do projeto](#estrutura-do-projeto)
- [Fases](#fases)
- [Documentação para agentes e skills](#documentação-para-agentes-e-skills)

---

## Documentação de produto

Esta seção reúne a visão original do projeto (antes em `DOCUMENTAÇÃO.txt`), preservada aqui como fonte de produto. A seção 5, que estava em branco, foi preenchida por [Arquitetura e stack](#arquitetura-e-stack).

### 1. Visão Geral e Propósito

**O que é:** O Manual do BEM é uma plataforma digital em formato de livro interativo e adaptativo, projetada para democratizar a educação socioeconômica e financeira no Brasil.

**Propósito central:** Oferecer clareza e direcionamento prático para brasileiros que desejam evoluir financeiramente, mas se encontram estagnados ou expostos a armadilhas de consumo e endividamento.

**Metodologia adaptativa:** Reconhecendo que cada brasileiro vive uma realidade diferente, a plataforma adapta seu conteúdo dinamicamente ao momento de vida do usuário, evitando frustrações com dicas inaplicáveis e cobrindo desde estratégias de sobrevivência e dignidade (direitos, renda emergencial, benefícios) até o estágio de crescimento e acúmulo (poupança, investimentos, alavancagem de carreira). Além disso, atua como um "escudo" contra armadilhas financeiras modernas (bets, juros abusivos, golpes).

### 2. Motor de Adaptação de Conteúdo (o "Raio-X")

O grande diferencial tecnológico da plataforma. O texto lido no navegador se molda ao leitor através de variáveis coletadas de forma amigável e progressiva. As informações coletadas são divididas nos seguintes grupos:

- **Identidade e regionalismo:** nome, idade, gênero, bairro, cidade, estado (adapta tom de voz e leis regionais).
- **Emergência absoluta:** saúde, segurança alimentar, moradia, nome sujo (gatilhos para priorizar sobrevivência e acionamento de assistência social).
- **Passivo e custo de vida:** renda mensal, custos com moradia, dívidas, valor das dívidas, animais de estimação.
- **Estrutura familiar e rede de apoio:** filhos, quantidade de filhos, rede de apoio (para deixar os filhos), dependentes extras, renda conjunta, benefícios sociais (Bolsa Família, BPC).
- **Capacidade de produção e tempo:** situação de emprego, profissão atual, dias de folga, tempo de deslocamento, atenção no deslocamento.
- **Arsenal logístico:** escolaridade, veículo de locomoção, ferramentas disponíveis, habilidades práticas, nível de acesso à internet.
- **Hábitos, vícios e traumas:** vícios comuns (cigarro, bets/apostas, álcool), histórico de golpes, dívida com agiota, nível de estresse.
- **Propósito:** sonho de vida, sonho profissional.

No MVP, só entra pergunta que muda alguma recomendação; as respostas ficam **somente no aparelho** do leitor. O fluxo completo — necessidade → perfil → regra → página e trecho condicional, com fluxogramas Mermaid, catálogo N01–N28, regras do motor e contrato de cada tela — está em [`docs/FLUXO-ADAPTATIVO.md`](docs/FLUXO-ADAPTATIVO.md). As regras invioláveis estão em [`AGENTS.md`](AGENTS.md).

### 3. Estrutura de Conteúdo e Solução de Problemas

O conteúdo modular é focado em resolver dores reais mapeadas do cotidiano brasileiro, organizadas de forma abrangente para atender desde a estagnação mais crítica até o crescimento:

- **Resolução rápida:** acesso a benefícios/tarifas sociais, currículo, direitos básicos, precificação para autônomos, abertura de MEI.
- **Curto prazo:** renda extra urgente, fuga de golpes, renegociação de pequenas dívidas bancárias.
- **Médio prazo:** criação do primeiro fundo de sobrevivência, corte de vícios (bets/apostas), melhoria de emprego.
- **Longo prazo/estrutural:** como lidar com subempregos (escala 6x1), dívidas com agiotas, imposto familiar (sustentar parentes).

### 4. Diretrizes de UX/UI

- **Mobile-first absoluto:** desenhado estritamente para leitura e toque em telas de smartphones.
- **Tema claro monocromático:** do branco ao preto, zero cor, janelas retas de borda fina e sem sombras; a urgência se destaca por bloco invertido, borda grossa, ícone e rótulo. Não há modo escuro nem alternância de tema.
- **Textos curtos e escaneáveis:** prevenção contra fadiga de leitura, considerando o esgotamento mental de parte do público e garantindo rápida absorção de quem busca soluções práticas.

### 5. Arquitetura Técnica e Hospedagem

Preenchida na seção [Arquitetura e stack](#arquitetura-e-stack) deste README.

---

## Arquitetura e stack

Um único projeto Next.js full-stack na Vercel, com painel administrativo incluído:

```text
Leitor (celular) ──▶ Next.js na Vercel ──▶ Neon PostgreSQL (conteúdo, usuários, configurações)
                         │  └─ /admin e /api: Payload CMS 3
                         │  └─ /revalidar: revalidação interna (tags + paths)
                         └─▶ Vercel Blob (imagens e variantes WebP)
```

| Área            | Escolha                                                            | Por quê                                                                                                                                                                                                                                                                                                                            |
| --------------- | ------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Aplicação       | Next.js 16 (App Router) + React + TypeScript estrito na Vercel     | Já está no seu stack; páginas públicas renderizadas no servidor/ISR (rápidas e boas para SEO) e painel no mesmo projeto.                                                                                                                                                                                                           |
| Banco           | Neon (PostgreSQL)                                                  | Já é o banco do seu curso. Guarda conteúdo, mídias, usuários e configurações. Dados pessoais do leitor **não** vão para o banco.                                                                                                                                                                                                   |
| CMS e painel    | Payload CMS 3 dentro do Next.js                                    | Painel em `/admin` pronto e bonito, biblioteca de mídia, artigos/blocos e controle de acesso. Código aberto, sem mensalidade; usa o próprio Next.js e o Neon. Na Fase 4 entrou o CMS mínimo (`Artigos` + globais `Ajuda`, `Sobre`, `Duvidas`); rascunhos/versões e o editor rico (Lexical) com blocos visuais ficam para a Fase 5. |
| Imagens         | Vercel Blob + redimensionamento pelo Payload                       | Upload pelo painel, variantes otimizadas para celular (`miniatura`, `cartao`, `capa`) em WebP no Blob público, com URLs diretas aceitas pelo `next/image`; armazenamento fora do repositório.                                                                                                                                      |
| Estilo          | Tailwind CSS 4 com tokens em CSS variables                         | Mobile-first, tema claro monocromático, cantos retos sem sombra, contrastes centralizados e componentes consistentes.                                                                                                                                                                                                              |
| Personalização  | Motor de regras em TypeScript, só no navegador (Fases 3–4)         | Determinístico, testável e transparente ("por que recomendamos isso"), sem custo de IA. Respostas nunca saem do aparelho.                                                                                                                                                                                                          |
| Dados do leitor | `localStorage` versionado, com consentimento explícito (Fases 3–4) | Saúde, dívidas, apostas e benefícios ficam só no aparelho. Sem login de leitor e sem risco de vazamento no banco.                                                                                                                                                                                                                  |
| Hospedagem      | Vercel (plano Hobby)                                               | Deploy automático, previews de cada branch/PR, HTTPS e domínio próprio.                                                                                                                                                                                                                                                            |
| Analytics       | Cloudflare Web Analytics (sem cookies) ou nenhum (fase futura)     | Só visitas agregadas. Nunca enviar respostas do Raio-X nem usar pixels de terceiros.                                                                                                                                                                                                                                               |
| Qualidade       | ESLint, Prettier, Vitest e GitHub Actions                          | A cada push: lint, tipos, testes e build.                                                                                                                                                                                                                                                                                          |

Fora do MVP, por decisão consciente: login de leitor, sincronização entre aparelhos, IA generativa, app nativo e CMS próprio.

### Cache e revalidação (Next.js 16.5.3)

- `@payload-config` aponta para `src/payload.config.ts`.
- Leituras públicas ficam em `src/lib/conteudo/queries.ts`, com `'use cache'`, `cacheTag('site' | 'midia' | 'artigos' | 'ajuda' | 'sobre' | 'duvidas')` e `cacheLife({ stale: 300, revalidate: 300, expire: 600 })` (5 minutos). A normalização Payload → tipos públicos é pura em `src/lib/conteudo/artigos.ts`.
- `revalidateTag` nesta versão exige **dois argumentos**; o endpoint `/revalidar` usa `revalidateTag(tag, { expire: 0 })` e `revalidatePath(path, type?)`.
- Se o banco estiver indisponível (ex.: build de CI sem banco), as queries logam o erro e devolvem fallback seguro, para o build não quebrar.
- **URLs de mídia:** o plugin do Vercel Blob usa `disablePayloadAccessControl: true` na coleção `Midia`, gerando URLs públicas diretas (`https://<store>.public.blob.vercel-storage.com/...`), aceitas pelo `remotePatterns` do `next/image`. O helper puro `src/lib/conteudo/urls.ts` (`normalizarUrlImagem`) converte URLs absolutas do próprio site (`SITE_URL`/`VERCEL_URL`) em caminho relativo (`/api/midia/file/...`), cobrindo o fallback local sem `BLOB_READ_WRITE_TOKEN`.

---

## Custos, limites gratuitos e fallback para Pro

| Serviço        | Plano gratuito                             | Observações                                                                                                                                                                         |
| -------------- | ------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Vercel         | Hobby (R$ 0)                               | Uso pessoal **não comercial**, com limites de banda e funções. Se houver anúncios, assinatura ou patrocínio, migre para **Vercel Pro** (pago) ou hospedagem equivalente.            |
| Neon           | Free (R$ 0)                                | Use branches separadas (`dev`, `preview`, `prod`) e fique atento à suspensão por inatividade e às cotas de armazenamento/computação. Se o projeto crescer, upgrade para plano pago. |
| Vercel Blob    | Cota gratuita                              | Limite o tamanho dos uploads e mantenha as variantes otimizadas para não estourar armazenamento e tráfego. Se estourar, plano pago ou storage compatível S3.                        |
| Domínio        | Já pago até abril de 2027                  | Registro.br; ative lembrete de renovação.                                                                                                                                           |
| GitHub Actions | Minutos gratuitos para repositório público | CI roda lint, tipos, testes e build com Postgres de serviço.                                                                                                                        |

**Fallback para Pro:** se o projeto começar a monetizar ou crescer além das cotas, troque a Vercel Hobby pelo Pro (mesmo fluxo de deploy e domínio) e avalie os planos pagos do Neon/Blob. Nada no código muda; só variáveis e limites de conta.

---

## Rodando localmente

Pré-requisitos: **Node 24 LTS** (veja `.nvmrc`), npm e um banco PostgreSQL acessível (Neon branch `dev` ou Postgres local).

```bash
# 1. Dependências
npm install

# 2. Configuração local (sem valores reais no repositório)
cp .env.example .env.local
# edite .env.local com DATABASE_URL, DATABASE_URL_DIRECT, PAYLOAD_SECRET, REVALIDATE_SECRET etc.

# 3. Schema do banco (migrações versionadas; nunca há push automático)
npm run db:migrate

# 4. Conteúdo inicial no CMS (18 artigos + Ajuda/Sobre/Dúvidas; idempotente)
# Na Vercel, o vercel-build executa este seed quando os artigos ainda não existem.
npm run db:seed:conteudo

# 5. Desenvolvimento
npm run dev
```

- Site público: <http://localhost:3000>
- Painel: <http://localhost:3000/admin>
- No primeiro acesso ao painel, o Payload permite criar o **primeiro usuário**; ele é forçado a `admin`. Depois disso não há cadastro público — só administradores criam contas.
- Em produção, `SITE_URL=https://manualdobem.com.br`. Para testar revalidação no servidor local, use temporariamente `SITE_URL=http://localhost:3000` no `.env.local` (o helper envia `POST /revalidar` para essa URL).
- Sem `BLOB_READ_WRITE_TOKEN`, os uploads são gravados localmente em `./midia` (ignorada pelo Git).

### Visualizar cores no VS Code

O repositório recomenda a extensão **Tailwind CSS IntelliSense** (`bradlc.vscode-tailwindcss`) em `.vscode/extensions.json` e já a configura em `.vscode/settings.json` (o VS Code pergunta se quer instalá-la ao abrir o projeto). Ela autocompleta classes, mostra a cor de cada utilitário (`bg-superficie`, `text-destaque` etc.) e lê os tokens de `src/styles/globals.css`. Os valores hex dentro do próprio `globals.css` aparecem com o swatch nativo do VS Code (`editor.colorDecorators`).

Para instalar pela linha de comando:

```bash
code --install-extension bradlc.vscode-tailwindcss
```

Quality gates:

```bash
npm run format:check   # ou npm run format
npm run lint
npm run typecheck
npm test
npm run build
```

---

## Onlook (edição visual local)

O **Onlook** é um aplicativo desktop opcional para visualizar o Manual do BEM em um canvas com frames do app real rodando em `http://localhost:3000`. Ele não faz parte do runtime do site nem do deploy: serve como painel visual para desktop/mobile e para todas as áreas administrativas, além de permitir que o Claude Code mostre onde está trabalhando e confira o resultado das edições.

### Como o ambiente está montado

- O projeto `manual-do-bem` é aberto no Onlook em modo **in-place**, apontando para a pasta real do repositório (branch atual). As edições de código vão direto para os arquivos dessa pasta.
- Os frames são páginas locais (`localhost:3000`) servidas pelo `npm run dev`; o conteúdo e os dados continuam no seu ambiente local (`.env.local` com o banco Neon `dev`). O Onlook não substitui o `/admin` do Payload nem recebe os segredos do projeto.
- O Claude Code desta máquina se conecta ao Onlook por um **MCP local** (`claude mcp list` deve mostrar `onlook ... Connected`). A URL e o token de integração ficam em `%APPDATA%\Onlook Studio\mcp.json`, fora do repositório; nunca versione esse arquivo.
- O chat interno do Onlook e a caixinha de edição ao clicar ficam **desligados em projetos in-place** (`in-place-chat is off`, ONL-3462). Por isso não aparece chat lateral nem prompt ao selecionar um elemento: quem executa as edições de código é o Claude Code, e o Onlook funciona como preview e painel visual.

### Como abrir

1. Prepare o projeto local conforme a seção [Rodando localmente](#rodando-localmente): `npm install`, `.env.local` apontando para o Neon `dev`, `npm run db:migrate` e `npm run db:seed:conteudo` (quando necessário).
2. Suba o servidor manualmente em um terminal:

   ```bash
   npm run dev -- --port 3000
   ```

   O projeto in-place não tem setup/Start próprio do Onlook; se o servidor cair ou a porta 3000 estiver ocupada, os frames não carregam.

3. Abra o app **Onlook** no Windows e selecione o projeto `manual-do-bem`. Se ele ainda não aparecer, adicione a pasta raiz do repositório pelo próprio Onlook; o Claude Code se conecta ao MCP local exposto pelo app.
4. No Claude Code, confira a conexão:

   ```bash
   claude mcp list
   ```

   A linha do `onlook` deve aparecer como `Connected` (ex.: `onlook: http://127.0.0.1:47820/mcp (HTTP) - ✔ Connected`).

5. Em um banco `dev` vazio, o primeiro acesso a `/admin` (ou ao frame do admin) pede a criação do primeiro usuário, que é forçado a `admin`. Em um banco `dev` já configurado, os frames da página **Admin** aproveitam a sessão local; se a sessão expirar, faça login em `http://localhost:3000/admin/login` com o usuário local do banco `dev`. Não use a conta de produção no ambiente local.

### O que já está no canvas

- **Jornada**: `Bem-vindo`, `Raio-X`, `Manual`, `Artigos`, `Artigo` e `Bem-vindo mobile` (390 × 844).
- **Apoio e conta**: `Ajuda`, `Sobre`, `Dúvidas`, `Configurações`, `Privacidade` e `Progresso`.
- **Admin**: `Painel administrativo`, `Conteúdos adaptativos`, `Artigos (CMS)`, `Novo artigo`, `Mídias`, `Ajuda`, `Sobre`, `Dúvidas`, `Laboratório`, `Painel de usuários`, `Usuários (CMS)` e `Instruções administrativas`.

### Como usar no dia a dia

- **Textos de conteúdo (artigos, Ajuda, Sobre e Dúvidas):** edite pelos frames da página **Admin** ou por `http://localhost:3000/admin`, usando o formulário normal do Payload. Ao salvar, a revalidação do site é disparada; se o texto não aparecer na hora no frame público, recarregue o frame (o cache também tem TTL de segurança de 5 minutos).
- **Design e textos fixos da interface (títulos, botões, espaçamentos, tipografia, layout):** descreva a mudança no chat do Claude Code, por exemplo:

  > “Na tela Bem-vindo, aumente o título e reduza o texto de apoio.”

  O Claude altera os componentes React/Tailwind no repositório, usa o MCP do Onlook para mostrar o cursor/frame e confere o resultado no preview. No Onlook, clique em **Follow your agent** (canto superior esquerdo do canvas) para acompanhar o cursor e ver o frame atualizar em tempo real.

- **Navegação no canvas:** `D` entra no modo **Design**, `P` no modo **Preview**; `Files → Pages` alterna as páginas `Jornada`, `Apoio e conta` e `Admin`; `Files → Designs` lista e seleciona os frames da página atual.
- **Conteúdo dinâmico:** não peça ao agente para “editar o texto de um artigo” pelo código do Onlook — esse texto vem do CMS e deve ser alterado pelo `/admin`.

### Cuidados

- O modo in-place grava as edições diretamente na working tree da branch atual. Antes de experimentar mudanças grandes, crie uma branch ou faça um commit e revise o `git diff`; valem as regras de `AGENTS.md` (sem push automático para `main` e sem abrir/mergear PR automaticamente).
- Todo pedido de design deve preservar o padrão do Manual do BEM: tema claro monocromático (sem cores), cantos retos, sem sombras, mobile-first a partir de 360 px, alvos de toque ≥ 44 px e acessibilidade.
- Nunca commite `%APPDATA%\Onlook Studio\mcp.json` nem valores reais do `.env.local`; os segredos ficam somente na máquina local.
- Frames de páginas de canvas inativas não ficam montados até a página ser ativada no Onlook. Avisos de desenvolvimento do Next.js (`new Date()`/`generateMetadata`) podem aparecer nos metadados dos frames sem impedir a renderização da tela.
- Se quiser evitar telemetria do próprio aplicativo Onlook, desative **Share analytics** nas configurações dele.

---

## Variáveis de ambiente

Nunca commite valores reais. `.env.example` documenta as chaves sem valores.

| Variável                | Onde usar                 | Descrição                                                                                                                                                       |
| ----------------------- | ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `APP_ENV`               | Vercel, CI e local        | `dev` (local), `preview` (Vercel Preview), `prod` (Vercel Production) ou `ci` (fora da Vercel). Guarda das migrações: precisa bater com `VERCEL_ENV` na Vercel. |
| `DATABASE_URL`          | Vercel e local            | Conexão **pooled** do Neon (host com `-pooler`), usada em runtime.                                                                                              |
| `DATABASE_URL_DIRECT`   | Vercel e local            | Conexão **direta** (sem pool) do Neon, usada por `scripts/db-migrate.mjs` em migrações.                                                                         |
| `PAYLOAD_SECRET`        | Todos                     | Segredo longo e aleatório do Payload (`openssl rand -base64 32`). Sem ele o app não inicia.                                                                     |
| `BLOB_READ_WRITE_TOKEN` | Vercel e local (opcional) | Token do Vercel Blob. Vazio = uploads locais em `./midia`.                                                                                                      |
| `REVALIDATE_SECRET`     | Vercel e local            | Segredo compartilhado dos hooks com `POST /revalidar`. Longo e aleatório.                                                                                       |
| `SITE_URL`              | Vercel Production e local | URL pública do site, sem barra final (ex.: `https://manualdobem.com.br`). Em previews, se ausente, o helper deriva de `VERCEL_URL`.                             |
| `VERCEL_URL`            | Vercel (automática)       | Fornecida pela Vercel na preview; não precisa cadastrar.                                                                                                        |

### O que cadastrar na Vercel

- **Production:** `APP_ENV=prod`, `DATABASE_URL` e `DATABASE_URL_DIRECT` da branch Neon `prod`, `PAYLOAD_SECRET`, `REVALIDATE_SECRET`, `SITE_URL=https://manualdobem.com.br`, `BLOB_READ_WRITE_TOKEN`.
- **Preview:** `APP_ENV=preview`, `DATABASE_URL` e `DATABASE_URL_DIRECT` da branch Neon `preview`, `PAYLOAD_SECRET`, `REVALIDATE_SECRET`, `BLOB_READ_WRITE_TOKEN`. `SITE_URL` pode ficar vazio (usa `VERCEL_URL`) ou apontar para o domínio de preview.
- **Development / local:** `.env.local` com `APP_ENV=dev`, URL da branch Neon `dev` (ou Postgres local), segredos e `SITE_URL=https://manualdobem.com.br` (use `http://localhost:3000` só ao testar a revalidação no servidor local).
- O domínio `manualdobem.com.br` é o domínio principal (apex) do projeto `manual-do-bem` na Vercel; o DNS usa os nameservers da Vercel (`ns1.vercel-dns.com`/`ns2.vercel-dns.com`) e `www.manualdobem.com.br` redireciona (308) para o apex.

### O que configurar no Neon

- Projeto Neon com três branches: `prod` (usada pela Vercel Production), `preview` (Vercel Preview) e `dev` (local/desenvolvimento).
- Copie a connection string **pooled** para `DATABASE_URL` e a **direta** (sem `-pooler`) para `DATABASE_URL_DIRECT`.
- No CI, o build roda contra um Postgres de serviço efêmero; nunca use a branch de produção nos testes.

---

## Scripts

| Comando                                   | O que faz                                                                                                                                                                                                          |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `npm run dev`                             | Servidor de desenvolvimento (site + `/admin`).                                                                                                                                                                     |
| `npm run build`                           | Build de produção.                                                                                                                                                                                                 |
| `npm run vercel-build`                    | Aplica migrações, semeia o conteúdo inicial se ainda não houver artigos (`--somente-se-vazio`) e roda `next build`; usado pela Vercel.                                                                             |
| `npm run start`                           | Serve o build de produção.                                                                                                                                                                                         |
| `npm run lint`                            | ESLint.                                                                                                                                                                                                            |
| `npm run typecheck`                       | `tsc --noEmit`.                                                                                                                                                                                                    |
| `npm test` / `npm run test:watch`         | Vitest.                                                                                                                                                                                                            |
| `npm run format` / `npm run format:check` | Prettier.                                                                                                                                                                                                          |
| `npm run generate:types`                  | Gera `src/payload-types.ts`.                                                                                                                                                                                       |
| `npm run generate:importmap`              | Gera `src/app/(payload)/admin/importMap.js`.                                                                                                                                                                       |
| `npm run db:migrate:create -- <nome>`     | Cria migração em `src/migrations` (apenas `APP_ENV=dev`).                                                                                                                                                          |
| `npm run db:migrate`                      | Aplica migrações pendentes (usa `DATABASE_URL_DIRECT`).                                                                                                                                                            |
| `npm run db:migrate:status`               | Lista migrações e se já rodaram.                                                                                                                                                                                   |
| `npm run db:seed:conteudo`                | Semeia 18 artigos + Ajuda/Sobre/Dúvidas a partir de `src/conteudo-demo/`, removendo avisos de demonstração (idempotente; `--forcar` sobrescreve; `--somente-se-vazio` só cria artigos se a coleção estiver vazia). |

---

## Revalidação de cache sem deploy

```text
Hook do Payload (Artigos / Ajuda / Sobre / Duvidas / ConfiguracoesSite / Midia)
  └─ revalidarConteudo('artigos' | 'ajuda' | 'sobre' | 'duvidas' | 'site' | 'midia')
       └─ POST {SITE_URL ou https://VERCEL_URL}/revalidar
            headers: x-revalidate-secret: $REVALIDATE_SECRET
            body: { "evento": "artigos" }
              └─ Route Handler src/app/revalidar/route.ts
                   ├─ valida segredo (sha256 + timingSafeEqual)
                   ├─ valida { evento } com Zod estrito (mapa fixo, sem paths/tags do cliente)
                   ├─ revalidateTag(tag, { expire: 0 })
                   └─ revalidatePath(path, type?)
```

- Endpoint fora de `/api` para não colidir com o catch-all do Payload; os headers de segurança em `next.config.ts` apenas adicionam cabeçalhos e **não bloqueiam** `/revalidar`.
- Timeout de 3 s; qualquer falha é apenas logada e não desfaz o salvamento no CMS.
- Eventos atuais:
  - `site` → tag `site`, `revalidatePath('/', 'layout')` (ainda disparado por `ConfiguracoesSite`, global oculto).
  - `midia` → tag `midia`, `revalidatePath('/')` (upload/edição/exclusão de `Midia`).
  - `artigos` → tag `artigos`, `revalidatePath('/', 'layout')` (disparado por `Artigos` somente quando o documento atual ou anterior estava publicado; `context.skipRevalidate` desliga em seeds).
  - `ajuda`, `sobre`, `duvidas` → tag com o próprio nome + `revalidatePath('/', 'layout')` (globais editáveis por staff).
- Teste manual rápido (com o servidor rodando e o segredo correto):

```bash
curl -i -X POST http://localhost:3000/revalidar \
  -H "content-type: application/json" \
  -H "x-revalidate-secret: $REVALIDATE_SECRET" \
  -d '{"evento":"site"}'
# esperado: 200 {"revalidado":true,"evento":"site"}
# segredo errado: 401; evento desconhecido ou campo extra: 400
```

O mapa de eventos das próximas fases (capítulos, tópicos, emergência) está em `AGENTS.md`.

---

## Migrações, ambientes Neon e contingência do preview

- `push: false` **sempre** no `postgresAdapter`; o schema só muda por migrações em `src/migrations`, criadas com `npm run db:migrate:create -- nome`, revisadas e commitadas. Nunca edite uma migração já aplicada.
- Mudanças destrutivas em duas etapas: **expandir** (adicionar o novo sem quebrar o antigo), publicar, e só depois **contrair** (remover o antigo).
- `scripts/db-migrate.mjs` carrega `.env.local`/`.env`, usa `DATABASE_URL_DIRECT` para migrar e valida `APP_ENV` × `VERCEL_ENV` (`scripts/ambiente-migracao.mjs`):
  - `APP_ENV=ci` é proibido na Vercel.
  - `APP_ENV` precisa bater com o ambiente da Vercel (`prod` em Production, `preview` em Preview).
  - `migrate:create` só é permitido localmente (`APP_ENV=dev`).
- `vercel-build` roda as migrações antes do `next build`. Se a migração falhar, o deploy falha e a versão anterior continua no ar.
- Depois das migrações, o `vercel-build` roda `tsx scripts/semear-conteudo.ts --somente-se-vazio`: em um ambiente sem artigos (primeiro deploy de preview/produção) os 18 artigos e as 3 telas de apoio são criados; se já houver artigos, nada é recriado ou sobrescrito (edições e exclusões feitas no painel são preservadas). Globais vazias também são preenchidas. O seed usa `context.skipRevalidate`.
- Snapshot/branch Neon antes de qualquer migração destrutiva.

### Contingência do Neon `preview` compartilhado

Enquanto o projeto é solo, a branch Neon `preview` é **compartilhada** por todos os previews da Vercel. Se surgir concorrência (mais de um preview ou build aplicando migrações ao mesmo tempo, ou risco de previews incompatíveis com o schema), adote uma das saídas:

1. **Mover migrações para fora do `vercel-build`:** aplicar migrações somente em Production (ou via fluxo manual aprovado) e deixar previews/previews rodando `next build` sem tocar no schema; nesse caso o preview usa o schema já migrado da branch compartilhada.
2. **Branch Neon por preview:** criar uma branch Neon isolada por preview (ex.: na integração da Vercel com o Neon, ou via script/API do Neon no build) e apontar `DATABASE_URL`/`DATABASE_URL_DIRECT` daquele deployment para a branch criada.
3. **Neon branch da PR:** usar a integração Neon–Vercel para que cada PR tenha sua própria branch de banco, com migrações aplicadas no build do preview.

Qualquer uma das opções exige atualizar `AGENTS.md` e a skill `publicar-verificar`.

---

## CI, Git e PR

- Workflow: `.github/workflows/ci.yml` (Node LTS lido do `.nvmrc`, Postgres 17 de serviço, `npm ci`, migrações, lint, typecheck, testes e build).
- **Regra de Git e PR:** nenhum agente ou automação faz `git push` para `main` nem abre/mescla PRs. O trabalho fica em uma branch própria (ex.: `feat/fase-1-plataforma`) com commits locais limpos; o mantenedor revisa o diff, dá push, abre o PR e aprova manualmente depois que os validadores do GitHub Actions passarem.
- Fluxo manual do mantenedor:

```bash
# na branch da tarefa, após revisar o diff
git status
git log --oneline -5
git push -u origin feat/fase-1-plataforma
# abrir o PR no GitHub e aguardar o CI verde antes de aprovar/mergear
```

---

## Segurança e privacidade

- Sem cadastro público de leitores; `/admin` é só para a equipe (`admin` e `editor`).
- Respostas do Raio-X e progresso ficam só no aparelho do leitor, com consentimento explícito e botão de apagar (implementado nas rotas públicas da jornada na Fase 3; chave `manual-do-bem:estado`, versão 1). Nada de dados sensíveis em banco, logs ou analytics.
- O Laboratório fica em `/admin/laboratorio`, acessível apenas por admin autenticado em **qualquer ambiente, inclusive produção** (sem login → `/admin/login`; editor → 404); `/laboratorio` redireciona para lá. A seção `ADMIN` da barra lateral só aparece com sessão staff (admin vê `PAINEL administrativo`, `CONTEÚDOS adaptativos`, `LABORATÓRIO de design`, `painel de USUÁRIOS`, `INSTRUÇÕES administrativas` e `SAIR`; editor vê `PAINEL administrativo` e `SAIR`). O painel usa os rótulos nativos do Payload em português (`i18n` com `pt`, fallback `pt`), com atalho de conta em `/admin/usuarios/account`.
- Segredos apenas em variáveis de ambiente; `.env*` fora do Git, exceto `.env.example` sem valores.
- Headers de segurança em `next.config.ts` (`X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`) sem bloquear `/revalidar`.
- `alt` obrigatório em toda imagem; apenas formatos de imagem seguros (`jpeg`, `png`, `webp`, `avif`), sem SVG.
- Payload com `telemetry: false`, sem scripts de terceiros.
- Regras completas e invioláveis em [`AGENTS.md`](AGENTS.md).

---

## Estrutura do projeto

```text
README.md
AGENTS.md                    # fonte de verdade para agentes e devs
CLAUDE.md                    # importa @AGENTS.md
.env.example                 # chaves sem valores
.claude/skills/*/SKILL.md    # conteudo-cms, raio-x, design-ui, publicar-verificar
.github/workflows/ci.yml
scripts/
  db-migrate.mjs
  ambiente-migracao.mjs
  semear-conteudo.ts       # seed idempotente: 18 artigos + Ajuda/Sobre/Dúvidas
src/
  app/
    (frontend)/              # layout público raiz
    (frontend)/(jornada)/    # jornada pública na raiz: / (redireciona), /bem-vindo, /manual, /artigos, /artigos/[id], /raio-x, /progresso, /ajuda, /privacidade, /sobre, /duvidas, /configuracoes + redirecionamentos legados
    (frontend)/laboratorio/  # redireciona para /admin/laboratorio (noindex/nofollow)
    (payload)/               # /admin (design do site), /api e GraphQL do Payload
    revalidar/route.ts       # endpoint interno de revalidação
  components/
    admin/                   # NavAdmin, DashboardAdmin, LoginAdmin, MarcaAdmin, EstruturaViewAdmin, views (/painel, /conteudo, /laboratorio, /usuarios, /instrucoes) e LaboratorioAdmin
    estrutura/               # BarraLateral, ShellPagina, SecaoAdminSidebar, SecaoAdminNav
  conteudo-demo/             # dados fictícios: vitrine do laboratório e origem do seed (teste estático)
  collections/               # Usuarios, Midia, Artigos
  globals/                   # ConfiguracoesSite (oculto), Ajuda, Sobre, Duvidas
  lib/
    acesso.ts
    admin/{acesso-views,acesso-view,navegacao}.ts  # guarda/atalhos das views admin
    auth/sessao.ts           # sessão staff no servidor (payload.auth)
    conteudo/{queries,artigos,urls,tipos}.ts
    jornada/navegacao.ts     # grupos da barra lateral e rodapé da jornada (site e admin)
    jornada/rotas.ts         # rotas públicas da jornada (raiz) + rotaInicial(temPerfil)
    progresso/progresso.ts   # progresso de leitura no aparelho
    raio-x/{topicos,perfil,perguntas,motor,armazenamento}.ts  # puros, sem rede/ambiente
    revalidacao/{eventos,segredo,revalidar}.ts
  migrations/                # migrações versionadas (inicial + artigos_e_paginas_apoio)
  styles/globals.css         # tokens Tailwind 4 do site
  styles/barra-lateral.css   # barra lateral compartilhada entre site e /admin
  styles/payload-admin.css   # redesign monocromático do /admin
  styles/laboratorio-admin.css # vitrine dentro de /admin/laboratorio
  payload.config.ts
  payload-types.ts
docs/
  ROADMAP.md                 # roteiro oficial das fases
  HANDOFF.md                 # estado atual, ambientes e como retomar
  DIRECAO-VISUAL.md          # direção visual, telas, ferramentas e verificação visual
  FLUXO-ADAPTATIVO.md        # fluxograma perfil → páginas e trechos (fonte da jornada adaptativa)
  GUIA-DE-CONTEUDO.md        # guia simples da pessoa escritora para o painel
tests/
```

Estrutura planejada para as próximas fases (ainda não criada): `src/blocks/` (FacaAgora, Atencao, SaibaMais, na Fase 5), coleções `Topicos` e `Capitulos` e global `PaginaEmergencia` (Fase 5). Na Fase 4, o CMS real (`Artigos`, `Ajuda`, `Sobre`, `Duvidas`) já alimenta as rotas públicas via `src/lib/conteudo/queries.ts`; os dados fictícios de `src/conteudo-demo/` ficaram restritos à vitrine `LaboratorioAdmin.tsx` e à origem do seed `scripts/semear-conteudo.ts`.

---

## Fases

O roteiro oficial, com entregáveis, guardrails e modelo de issue, está em [`docs/ROADMAP.md`](docs/ROADMAP.md). Resumo:

1. **Fase 1 — Plataforma e corte vertical (concluída e em produção):** Next.js, TypeScript estrito, Tailwind, ESLint/Prettier, Vitest, Payload 3 + Neon + Vercel Blob; `Usuarios` (admin/editor, sem cadastro público), `Midia` (`alt` obrigatório, variantes WebP no Blob), `ConfiguracoesSite`, queries com cache + TTL 5 min, helper `revalidarConteudo` + endpoint `/revalidar`, migração inicial, CI, README/AGENTS/CLAUDE/skills. A página pública mínima foi substituída pela jornada; o `/admin` ganhou design próprio (marca, dashboard, login e CSS monocromáticos) e passou a usar a mesma barra lateral da home, com a seção ADMIN e o atalho Laboratório.
2. **Fase 2 — Laboratório visual e ferramentas (implementada):** direção visual, tokens, kit de componentes, mapa de telas e ferramentas do MVP e fluxo de verificação visual; a vitrine agora é a view `/admin/laboratorio` (restrita a admin em qualquer ambiente, com dados fictícios) e `/laboratorio` redireciona para lá.
3. **Fase 3 — Jornada navegável (promovida para as rotas públicas na raiz):** leitura, Raio-X com motor puro e armazenamento local, plano pessoal, progresso, ajuda e privacidade navegáveis em `/`, `/bem-vindo`, `/manual`, `/artigos`, `/artigos/[id]`, `/raio-x`, `/progresso`, `/ajuda`, `/privacidade`, mais apoio em `/sobre`, `/duvidas` e `/configuracoes`, com blocos condicionais por perfil e documento-fluxograma em `docs/FLUXO-ADAPTATIVO.md`. Nada do perfil sai do aparelho; redirecionamentos legados: `/meu-manual`, `/emergencia` e `/capitulos/[slug]`.
4. **Fase 4 — Conteúdo real mínimo (piloto, implementada):** coleção `Artigos` (ID numérico público, `publicado`, autor padrão Lidriel, fontes e blocos `paragrafo`/`facaAgora`/`atencao`/`saibaMais` com `para`), globais `Ajuda`, `Sobre` e `Duvidas`, queries públicas com cache/TTL e fallback seguro, eventos `artigos`/`ajuda`/`sobre`/`duvidas` no `/revalidar`, seed idempotente dos 18 artigos + apoio, guia `docs/GUIA-DE-CONTEUDO.md` v0 e painel com rotas amigáveis e instruções. Sem rascunhos/versões, Lexical completo, preview, coleção de tópicos ou revalidação por slug.
5. **Fase 5 — Operação de conteúdo completa:** `Topicos` com sync e contrato, `Capitulos` com rascunhos/versões, Lexical e blocos, `/preview` autenticado, `PaginaEmergencia`, revalidação por slug com templates fixos e guia final.
6. **Fase 6 — Endurecimento e lançamento:** acessibilidade, desempenho, SEO/OG/sitemap/404, revisão de privacidade e segurança, headers, testes E2E/visuais, operação e checklist de lançamento.

A produção de conteúdo começa como piloto na Fase 4 e corre em paralelo às Fases 5 e 6.

---

## Documentação para agentes e skills

- [`AGENTS.md`](AGENTS.md): regras invioláveis (Git/PR, privacidade, revalidação, migrações, rascunhos/segurança, tópicos puros, conteúdo, acessibilidade, acesso), comandos, mapa do repositório.
- [`docs/ROADMAP.md`](docs/ROADMAP.md): roteiro oficial das fases, princípios de vibe coding, guardrails e modelo de issue.
- [`docs/HANDOFF.md`](docs/HANDOFF.md): estado atual da produção/ambientes, o que existe no código e como retomar na próxima fatia.
- [`docs/FLUXO-ADAPTATIVO.md`](docs/FLUXO-ADAPTATIVO.md): fluxograma e contratos da jornada adaptativa (perfil → recomendação → página/trecho condicional), com catálogo N01–N28 e regras R0–R8.
- [`docs/DIRECAO-VISUAL.md`](docs/DIRECAO-VISUAL.md): direção visual, mapa de telas, inventário do MVP e verificação visual.
- [`docs/GUIA-DE-CONTEUDO.md`](docs/GUIA-DE-CONTEUDO.md): guia simples da pessoa escritora para usar o painel, editar artigos e telas de apoio, publicar e sair.
- `CLAUDE.md`: importa `@AGENTS.md` para o Claude Code.
- Skills em `.claude/skills/`:
  - `conteudo-cms` — como mexer em coleções, campos, blocos, mídia, tipos, migrações e no visual do `/admin` do Payload.
  - `raio-x` — perfil, perguntas, tópicos, regras do motor e privacidade.
  - `design-ui` — tokens, componentes mobile-first, tema claro monocromático, barra lateral, laboratório visual e acessibilidade.
  - `publicar-verificar` — checklist de deploy, migrações no Neon, variáveis na Vercel e verificação do preview.
  - `fast-design` — modo de iteração rápida de layout/estética: digite `ativar fast design` para subir o `npm run dev`, abrir o Onlook com o projeto e tratar o restante da conversa como ajustes visuais rápidos; digite `fecha essa etapa` para encerrar e rodar a suíte completa.

> Em caso de dúvida sobre o Next.js instalado, leia `node_modules/next/dist/docs/` antes de codar: esta versão pode diferir do que você conhece (ex.: `revalidateTag` com dois argumentos).
