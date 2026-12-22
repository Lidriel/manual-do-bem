import Link from 'next/link'
import type { AdminViewServerProps } from 'payload'

import { garantirAcessoViewAdmin } from '@/lib/admin/acesso-view'

import { EstruturaViewAdmin } from './EstruturaViewAdmin'

const ATALHOS_TELA = [
  { id: 'painel', rotulo: 'Painel administrativo' },
  { id: 'conteudos', rotulo: 'Conteúdos adaptativos' },
  { id: 'apoio', rotulo: 'Telas de apoio' },
  { id: 'imagens', rotulo: 'Biblioteca de imagens' },
  { id: 'laboratorio', rotulo: 'Laboratório' },
  { id: 'usuarios', rotulo: 'Painel de usuários' },
  { id: 'publicacao', rotulo: 'Publicação e atualização' },
  { id: 'privacidade', rotulo: 'Privacidade e cuidado' },
]

export default async function InstrucoesAdmin(props: AdminViewServerProps) {
  garantirAcessoViewAdmin(props, true)

  const adminRoute = (props.payload.config.routes?.admin ?? '/admin').replace(/\/+$/, '')

  return (
    <EstruturaViewAdmin {...props} viewType="instrucoes">
      <main className="admin-painel admin-instrucoes">
        <header className="admin-painel__cabecalho">
          <p className="admin-painel__sobretitulo">Instruções administrativas</p>
          <h1 className="admin-painel__titulo">Guia rápido do painel</h1>
          <p className="admin-painel__descricao">
            Aqui estão as dicas de tudo o que o administrador pode fazer. Você não precisa usar
            terminal, GitHub nem código: cada alteração é salva pelo painel e o site é atualizado
            automaticamente.
          </p>
        </header>

        <nav aria-label="Índice das instruções" className="admin-instrucoes__indice">
          <h2 className="admin-painel__secao-titulo">Nesta página</h2>
          <ul>
            {ATALHOS_TELA.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`}>{item.rotulo}</a>
              </li>
            ))}
          </ul>
        </nav>

        <section id="painel" className="admin-instrucoes__secao">
          <h2>Painel administrativo</h2>
          <p>
            O painel inicial reúne os atalhos principais. Use a barra lateral para navegar entre o
            site público e as áreas administrativas. Como administrador, você vê Conteúdos
            adaptativos, Laboratório, Painel de usuários, Instruções e Sair. Pessoas com papel de
            editor veem apenas o painel e a saída.
          </p>
        </section>

        <section id="conteudos" className="admin-instrucoes__secao">
          <h2>Conteúdos adaptativos</h2>
          <p>
            Em{' '}
            <Link
              href={`${adminRoute}/conteudo`}
              prefetch={false}
              className="admin-link-sublinhado"
            >
              Conteúdos adaptativos
            </Link>{' '}
            ficam os artigos do manual. Use <strong>Create New</strong> para criar um artigo ou
            clique em um título para editar.
          </p>
          <ul>
            <li>
              <strong>ID e link público:</strong> cada artigo recebe um número automático. O link
              público é <code>/artigos/ID</code> (por exemplo, <code>/artigos/1</code>). O ID
              aparece na primeira coluna da lista e no endereço ao abrir o artigo.
            </li>
            <li>
              <strong>Slug interno:</strong> é gerado sozinho a partir do título. Não altere: ele
              mantém o progresso de leitura dos leitores e os links antigos funcionando.
            </li>
            <li>
              <strong>Publicado:</strong> só artigos com a caixa <strong>Publicado</strong> marcada
              aparecem no site. Desmarque para retirar do ar sem apagar.
            </li>
            <li>
              <strong>Campos principais:</strong> título, resumo (aparece nos cartões e no topo),
              autor (padrão <em>Lidriel</em>), eixo, tempo de leitura, data de revisão e tópicos
              usados pelo Raio-X para recomendar o artigo.
            </li>
            <li>
              <strong>Fontes:</strong> todo artigo precisa de pelo menos uma fonte oficial com
              órgão, título e endereço começando por <code>http://</code> ou <code>https://</code>.
            </li>
            <li>
              <strong>Blocos de conteúdo:</strong> monte o texto em parágrafos, caixas “Faça agora”,
              “Atenção” e “Saiba mais”. Cada bloco pode ter um campo opcional{' '}
              <strong>“Aparece só para quem tem”</strong>.
            </li>
            <li>
              <strong>Versão adaptativa (preparação):</strong> quando você marca uma ou mais
              condições nesse campo, o trecho aparece apenas para leitores cujo perfil do Raio-X
              tenha pelo menos uma delas. Se deixar vazio, o trecho aparece para todos. Todos os
              dados do perfil ficam somente no aparelho da pessoa leitora.
            </li>
          </ul>
        </section>

        <section id="apoio" className="admin-instrucoes__secao">
          <h2>Telas de apoio</h2>
          <p>Três páginas do site são editáveis pelo painel e aparecem na barra lateral:</p>
          <ul>
            <li>
              <Link
                href={`${adminRoute}/globals/ajuda`}
                prefetch={false}
                className="admin-link-sublinhado"
              >
                Ajuda e emergência
              </Link>
              : canais oficiais de ajuda, primeiros passos e lembretes. Os canais também aparecem
              nos alertas de emergência do Raio-X e do manual.
            </li>
            <li>
              <Link
                href={`${adminRoute}/globals/sobre`}
                prefetch={false}
                className="admin-link-sublinhado"
              >
                Sobre
              </Link>
              : parágrafos, princípios do projeto e aviso educativo.
            </li>
            <li>
              <Link
                href={`${adminRoute}/globals/duvidas`}
                prefetch={false}
                className="admin-link-sublinhado"
              >
                Dúvidas
              </Link>
              : perguntas e respostas frequentes.
            </li>
          </ul>
          <p>Depois de editar, clique em salvar. O site recebe a alteração automaticamente.</p>
        </section>

        <section id="imagens" className="admin-instrucoes__secao">
          <h2>Biblioteca de imagens</h2>
          <p>
            A biblioteca fica em{' '}
            <Link
              href={`${adminRoute}/collections/midia`}
              prefetch={false}
              className="admin-link-sublinhado"
            >
              Mídias
            </Link>{' '}
            e também é acessada pelos campos de imagem dos conteúdos. Envie apenas imagens (JPEG,
            PNG, WebP ou AVIF; SVG não é aceito) e escreva sempre o{' '}
            <strong>texto alternativo</strong>: ele é obrigatório e descreve a imagem para quem usa
            leitor de tela.
          </p>
        </section>

        <section id="laboratorio" className="admin-instrucoes__secao">
          <h2>Laboratório</h2>
          <p>
            O{' '}
            <Link
              href={`${adminRoute}/laboratorio`}
              prefetch={false}
              className="admin-link-sublinhado"
            >
              Laboratório
            </Link>{' '}
            é uma vitrine visual restrita ao administrador, com dados fictícios, para conferir
            componentes, tipografia e telas do projeto. Ele funciona em qualquer ambiente enquanto
            houver uma sessão de administrador; visitantes e editores não têm acesso.
          </p>
        </section>

        <section id="usuarios" className="admin-instrucoes__secao">
          <h2>Painel de usuários</h2>
          <p>
            Em{' '}
            <Link
              href={`${adminRoute}/usuarios`}
              prefetch={false}
              className="admin-link-sublinhado"
            >
              Painel de usuários
            </Link>{' '}
            você cria e gerencia as contas da equipe. Não existe cadastro público de leitores.
          </p>
          <ul>
            <li>
              <strong>Administrador:</strong> gerencia tudo, inclusive usuários, laboratório e
              instruções.
            </li>
            <li>
              <strong>Editor:</strong> cuida dos conteúdos e mídias, mas não acessa usuários,
              laboratório nem instruções.
            </li>
            <li>
              Use senhas fortes e não compartilhe contas. Você não pode excluir a própria conta nem
              o último administrador do sistema.
            </li>
          </ul>
        </section>

        <section id="publicacao" className="admin-instrucoes__secao">
          <h2>Publicação e atualização</h2>
          <ul>
            <li>Salvar um artigo publicado ou uma tela de apoio atualiza o site na hora.</li>
            <li>
              Artigos despublicados ou ainda não publicados não aparecem no site e não disparam
              atualização pública.
            </li>
            <li>
              Excluir um artigo publicado também atualiza o site. Prefira desmarcar{' '}
              <strong>Publicado</strong> quando quiser guardar o texto para depois.
            </li>
            <li>
              Se o site demorar alguns segundos para mostrar a mudança, aguarde e recarregue a
              página.
            </li>
          </ul>
        </section>

        <section id="privacidade" className="admin-instrucoes__secao">
          <h2>Privacidade e cuidado com o conteúdo</h2>
          <ul>
            <li>
              As respostas do Raio-X e o progresso de leitura ficam somente no aparelho da pessoa.
              Nunca peça para alguém enviar esses dados por formulário, mensagem ou e-mail.
            </li>
            <li>
              Não escreva dados pessoais, relatos de terceiros nem informações sensíveis nos
              artigos.
            </li>
            <li>
              Mantenha tom acolhedor e respeitoso, sem julgamento moral e sem promessas de
              enriquecimento.
            </li>
            <li>
              Todo conteúdo educativo precisa de fontes oficiais e de data de revisão atualizada.
            </li>
            <li>
              Deixe claro que o Manual do BEM é educativo e não substitui CRAS, Defensoria, Procon,
              serviços de saúde ou emergência.
            </li>
          </ul>
        </section>

        <p className="admin-painel__rodape">
          Para encerrar a sessão, clique em{' '}
          <Link href={`${adminRoute}/sair`} prefetch={false} className="admin-link-sublinhado">
            SAIR
          </Link>{' '}
          na barra lateral ou volte para o{' '}
          <Link href={`${adminRoute}/painel`} prefetch={false} className="admin-link-sublinhado">
            painel administrativo
          </Link>
          .
        </p>
      </main>
    </EstruturaViewAdmin>
  )
}
