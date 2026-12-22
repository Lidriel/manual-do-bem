import { Suspense, type ReactNode } from 'react'

import { SecaoAdminSidebar } from '@/components/estrutura/SecaoAdminSidebar'
import { ShellPagina } from '@/components/estrutura/ShellPagina'
import { SessaoJornadaProvider } from '@/components/jornada/SessaoJornadaProvider'
import { RODAPE_JORNADA, SECOES_NAVEGACAO_JORNADA } from '@/lib/jornada/navegacao'
import { ROTAS_JORNADA } from '@/lib/jornada/rotas'

export default function JornadaLayout({ children }: { children: ReactNode }) {
  return (
    <SessaoJornadaProvider>
      <ShellPagina
        secoesNavegacao={SECOES_NAVEGACAO_JORNADA}
        itensRodape={RODAPE_JORNADA}
        hrefInicio={ROTAS_JORNADA.inicio}
        secaoAdmin={
          <Suspense fallback={null}>
            <SecaoAdminSidebar />
          </Suspense>
        }
      >
        {children}
      </ShellPagina>
    </SessaoJornadaProvider>
  )
}
