import type { AdminViewServerProps } from 'payload'
import Link from 'next/link'

import { eAdmin } from '@/lib/acesso'

type CartaoPainel = {
  titulo: string
  descricao: string
  href: string
  acao: string
}

function nomeDoUsuario(usuario: unknown): string | null {
  if (typeof usuario !== 'object' || usuario === null) return null
  const nome = (usuario as { nome?: unknown }).nome
  return typeof nome === 'string' && nome.trim() ? nome.trim() : null
}

export default function DashboardAdmin(props: AdminViewServerProps) {
  const usuario = props.initPageResult?.req?.user ?? props.user
  const admin = eAdmin(usuario)
  const nome = nomeDoUsuario(usuario)
  const adminRoute = (props.payload?.config?.routes?.admin ?? '/admin').replace(/\/+$/, '')

  const cartoes: CartaoPainel[] = [
    {
      titulo: 'Conteúdos adaptativos',
      descricao:
        'Crie, edite e publique os artigos do manual e as telas de apoio (Ajuda, Sobre e Dúvidas). Cada artigo tem um ID e um link público /artigos/ID.',
      href: `${adminRoute}/conteudo`,
      acao: 'Abrir conteúdos',
    },
    ...(admin
      ? [
          {
            titulo: 'Laboratório',
            descricao:
              'Veja a vitrine visual e as ferramentas de demonstração do projeto, com dados fictícios. Acesso restrito ao administrador.',
            href: `${adminRoute}/laboratorio`,
            acao: 'Abrir laboratório',
          },
          {
            titulo: 'Painel de usuários',
            descricao: 'Crie e gerencie as contas de quem cuida do conteúdo do projeto.',
            href: `${adminRoute}/usuarios`,
            acao: 'Gerenciar usuários',
          },
          {
            titulo: 'Instruções',
            descricao:
              'Consulte dicas simples de todas as funcionalidades do painel: artigos, imagens, usuários, publicação e privacidade.',
            href: `${adminRoute}/instrucoes`,
            acao: 'Ler instruções',
          },
        ]
      : []),
  ]

  return (
    <main className="admin-painel">
      <header className="admin-painel__cabecalho">
        <p className="admin-painel__sobretitulo">Painel administrativo</p>
        <h1 className="admin-painel__titulo">Painel do Manual do BEM</h1>
        <p className="admin-painel__descricao">
          {nome ? `Olá, ${nome}.` : 'Olá.'} Escolha abaixo o que deseja cuidar. Quando você publica
          uma alteração, o site é atualizado automaticamente — não é preciso usar terminal nem
          GitHub.
        </p>
      </header>

      <section aria-labelledby="admin-painel-atalhos">
        <h2 id="admin-painel-atalhos" className="admin-painel__secao-titulo">
          Atalhos
        </h2>
        <ul className="admin-painel__grade">
          {cartoes.map((cartao) => (
            <li key={cartao.href} className="admin-painel__item">
              <Link href={cartao.href} prefetch={false} className="admin-painel__cartao">
                <span className="admin-painel__cartao-titulo">{cartao.titulo}</span>
                <span className="admin-painel__cartao-descricao">{cartao.descricao}</span>
                <span className="admin-painel__cartao-acao">{cartao.acao} →</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <p className="admin-painel__rodape">
        Quer ver o resultado?{' '}
        <Link href="/" prefetch={false} className="admin-link-sublinhado">
          Abra o site
        </Link>{' '}
        em outra aba.
      </p>
    </main>
  )
}
