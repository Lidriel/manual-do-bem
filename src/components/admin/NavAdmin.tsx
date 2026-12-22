import type { PayloadRequest, ServerProps } from 'payload'

import { BarraLateral } from '@/components/estrutura/BarraLateral'
import { SecaoAdminNav } from '@/components/estrutura/SecaoAdminNav'
import { obterPapel } from '@/lib/acesso'
import { itensAdminPorPapel } from '@/lib/admin/navegacao'
import { SECOES_NAVEGACAO_JORNADA } from '@/lib/jornada/navegacao'

type Props = {
  req?: PayloadRequest
} & ServerProps

/**
 * Barra lateral do painel: exatamente a mesma do site público
 * (marca, grupos e itens), com a seção ADMIN ao final.
 */
export default function NavAdmin(props: Props) {
  const usuario = props.req?.user ?? props.user
  const itensAdmin = itensAdminPorPapel(obterPapel(usuario))

  return (
    <div className="bl bl-nav-shell">
      <BarraLateral
        secoes={SECOES_NAVEGACAO_JORNADA}
        hrefInicio="/admin"
        secaoAdmin={<SecaoAdminNav itens={itensAdmin} />}
      />
    </div>
  )
}
