import type { Metadata, Viewport } from 'next'

import '@/styles/globals.css'

const NOME_SITE = 'Manual do BEM'
const DESCRICAO_SITE =
  'Educação socioeconômica e financeira para brasileiros: clareza e direcionamento prático, do que é urgente ao que você quer construir.'

export const metadata: Metadata = {
  title: {
    default: NOME_SITE,
    template: `%s — ${NOME_SITE}`,
  },
  description: DESCRICAO_SITE,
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
