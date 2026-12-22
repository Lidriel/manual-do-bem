# Guia de conteúdo — Manual do BEM

Este guia é para quem escreve e cuida do conteúdo. Você não precisa de terminal, GitHub nem código: tudo é feito pelo painel no navegador.

## 1. Entrar no painel

1. Abra `https://manualdobem.com.br/admin` (no seu ambiente, o endereço equivalente ao site).
2. Entre com o seu e-mail e senha. Não existe cadastro público: o primeiro administrador é criado quando o banco está vazio e, depois disso, só um administrador cria ou edita outras contas.
3. O painel abre no design do site: tema claro, preto e branco, sem cores. A barra lateral é a mesma do site.

No fim da barra lateral aparece a seção **ADMIN**:

- **PAINEL administrativo** (`/admin/painel`) — visão geral com os atalhos.
- **CONTEÚDOS adaptativos** (`/admin/conteudo`) — lista dos artigos e atalhos para Ajuda, Sobre, Dúvidas e Mídias.
- **LABORATÓRIO de design** (`/admin/laboratorio`) — vitrine visual com dados de exemplo (somente admin).
- **painel de USUÁRIOS** (`/admin/usuarios`) — contas do painel (somente admin).
- **INSTRUÇÕES administrativas** (`/admin/instrucoes`) — resumo rápido destas dicas (somente admin).
- **SAIR** (`/admin/sair`) — encerra a sessão.

Um editor vê apenas **PAINEL administrativo**, **CONTEÚDOS adaptativos** e **SAIR**. As telas de Laboratório, Usuários e Instruções são exclusivas do administrador.

## 2. Artigos

Os artigos ficam em **CONTEÚDOS adaptativos** (também acessíveis em `/admin/collections/artigos`).

### Campos de cada artigo

- **Título** e **Resumo** — o título aparece no catálogo e no topo da leitura; o resumo aparece nos cartões.
- **Autor** — vem como `Lidriel`; pode ser alterado, mas o padrão é `Lidriel`.
- **Eixo** — um dos eixos do manual (por exemplo, sobrevivência, direitos, orçamento, poupança).
- **Tópicos** — seleção múltipla das opções canônicas. Os tópicos ligam o artigo ao Raio-X e às recomendações do manual pessoal.
- **Tempo de leitura (minutos)** e **Revisado em** — aparecem para o leitor; toda leitura mostra a data de revisão.
- **Publicado** — só artigos marcados aparecem no site. Desmarcar tira o artigo do ar em instantes.
- **Endereço interno (`slug`)** — gerado automaticamente a partir do título e **não deve ser alterado**: ele preserva o progresso de leitura que já está no aparelho dos leitores, as recomendações e os links antigos `/capitulos/...`.
- **Fontes** — pelo menos uma fonte por artigo (`órgão`, `título` e `url`). Sempre use fontes oficiais (governo, órgãos de defesa do consumidor, banco central etc.) e revise as referências que ainda aparecem como “Referência em revisão” / `example.org`.
- **Blocos** — o corpo do artigo, montado em pedaços:
  - **Parágrafo** — texto corrido.
  - **Faça agora** — lista de passos práticos.
  - **Atenção** — alerta importante (aparece com borda preta grossa e ícone, sem depender de cor).
  - **Saiba mais** — explicação extra, com link opcional.

### O número do artigo e o link público

Cada artigo tem um **ID numérico** que aparece na lista do painel. O endereço público é `/artigos/ID` — por exemplo, `/artigos/1`, `/artigos/2` e assim por diante. Use esse endereço quando quiser compartilhar ou citar um artigo.

### Trechos que aparecem só para alguns leitores (adaptação)

Cada bloco tem o campo **“Aparece só para quem tem (opcional)”**, com caixas de seleção em linguagem simples (“tem filhos”, “mora de aluguel”, “mora no interior” etc.).

- **Deixar vazio** mostra o trecho para todo mundo.
- **Marcar uma ou mais condições** faz o trecho aparecer apenas para leitores cujo Raio-X indicou pelo menos uma dessas condições; para eles, o trecho ganha o selo “Para você”.
- Quem ainda não fez o Raio-X vê só os trechos gerais e um convite para fazer o Raio-X.

Essa é a parte adaptativa que já existe: o texto é o mesmo, e os trechos aparecem conforme o perfil local do leitor. Respostas e perfil nunca são enviados ao servidor.

### Publicar, editar e tirar do ar

1. Abra o artigo e faça as mudanças.
2. Marque **Publicado** (para ir ao ar) ou desmarque (para retirar) e clique em **Salvar**.
3. O site é atualizado automaticamente pelo evento `artigos` (sem novo deploy). Se o site ainda mostrar a versão anterior, aguarde até 5 minutos — é o tempo máximo de segurança do cache.

Excluir um artigo publicado também atualiza o site; artigos excluídos deixam de abrir (`/artigos/ID` retorna “não encontrado”).

## 3. Telas de apoio: Ajuda, Sobre e Dúvidas

Em **CONTEÚDOS adaptativos** há atalhos para os três conteúdos fixos:

- **Ajuda** (`/ajuda`) — é a página de canais de ajuda e emergência. Edite título, texto, nota, canais (nome, contato, descrição e link), primeiros passos e lembretes. Os canais também alimentam os alertas de emergência do Raio-X e do manual pessoal. **Sempre confira se os canais oficiais estão corretos e atualizados** e mantenha o aviso de que o site não substitui CRAS, Defensoria, Procon, serviços de saúde ou emergência.
- **Sobre** (`/sobre`) — parágrafos, princípios e aviso do projeto.
- **Dúvidas** (`/duvidas`) — perguntas e respostas frequentes.

Ao salvar qualquer uma delas, a tela pública atualiza sozinha (eventos `ajuda`, `sobre` e `duvidas`).

## 4. Mídias (imagens)

A biblioteca **Mídias** fica dentro de **CONTEÚDOS adaptativos** (e em `/admin/collections/midia`). Regras:

- Só são aceitas imagens `jpeg`, `png`, `webp` e `avif` (sem SVG).
- **Todo texto alternativo (`alt`) é obrigatório**: não é possível salvar ou enviar imagem sem `alt`. Descreva a informação que a imagem passa.
- Ao enviar, o painel gera as versões `miniatura` (320 px), `cartao` (640 px) e `capa` (1200 px) em WebP.

## 5. Laboratório

**LABORATÓRIO de design** (`/admin/laboratorio`, somente admin) é a vitrine visual com dados de exemplo para conferir tokens, componentes e telas. Funciona em qualquer ambiente, inclusive em produção, e não aparece no site público. `/laboratorio` apenas redireciona para lá. O laboratório não filtra trechos por perfil.

## 6. Usuários

Em **painel de USUÁRIOS** (`/admin/usuarios`, somente admin) você cria, edita e remove contas do painel. O ícone de pessoa acima da lista abre as configurações da sua conta (`/admin/usuarios/account`). Papéis:

- **admin** — acessa tudo, inclusive Laboratório, Usuários e Instruções, e cria/edita contas.
- **editor** — acessa o painel e os conteúdos (Artigos, Ajuda, Sobre, Dúvidas, Mídias); só vê a própria conta e não altera o próprio papel.

Não há cadastro público de leitores: leitores não fazem login e seus dados ficam no aparelho deles.

## 7. Instruções e saída

- **INSTRUÇÕES administrativas** (`/admin/instrucoes`) repete estas dicas dentro do painel, em linguagem simples.
- **SAIR** (`/admin/sair`) encerra a sessão e volta para a tela de login.

## 8. Tom, direitos e cuidado

- Toda leitura precisa de **fontes oficiais** e **data de revisão** visíveis.
- Sem promessas de enriquecimento e sem julgamento moral; tom respeitoso e acolhedor.
- Deixe claro que o conteúdo é educativo e não substitui CRAS, Defensoria, Procon, serviços de saúde ou emergência.
- Nunca escreva dados de leitores no conteúdo. O que você publica aparece para todos; o perfil do Raio-X e o progresso de leitura ficam somente no aparelho de cada pessoa.
- O que ainda não existe nesta etapa: rascunhos/versões, pré-visualização antes de publicar e agendamento. Publicar significa “já está no ar” (ou “sai do ar”, se desmarcar **Publicado**).
