import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import type { ReactNode } from 'react'

import { ShellPagina } from '@/components/estrutura/ShellPagina'
import { SessaoJornadaProvider } from '@/components/jornada/SessaoJornadaProvider'
import { NAVEGACAO_JORNADA_DEMO, RODAPE_JORNADA_DEMO } from '@/conteudo-demo/mapa'
import { ROTAS_JORNADA } from '@/lib/jornada/rotas'
import { laboratorioDisponivel } from '@/lib/laboratorio/disponivel'

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
  },
}

export default function JornadaLaboratorioLayout({ children }: { children: ReactNode }) {
  if (!laboratorioDisponivel(process.env.APP_ENV)) notFound()

  return (
    <SessaoJornadaProvider>
      <ShellPagina
        itensNavegacao={NAVEGACAO_JORNADA_DEMO}
        itensRodape={RODAPE_JORNADA_DEMO}
        hrefInicio={ROTAS_JORNADA.inicio}
      >
        {children}
      </ShellPagina>
    </SessaoJornadaProvider>
  )
}
