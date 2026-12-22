import type { Metadata, Viewport } from 'next'

import { getConfiguracoesSite } from '@/lib/conteudo/queries'
import '@/styles/globals.css'

export async function generateMetadata(): Promise<Metadata> {
  const configuracao = await getConfiguracoesSite()

  return {
    title: {
      default: configuracao.nome,
      template: `%s — ${configuracao.nome}`,
    },
    description: configuracao.descricaoCurta,
  }
}

export const viewport: Viewport = {
  themeColor: '#ffffff',
  colorScheme: 'light',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="min-h-dvh antialiased">{children}</body>
    </html>
  )
}
