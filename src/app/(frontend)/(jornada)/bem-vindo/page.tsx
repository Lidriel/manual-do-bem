import { InicioJornada } from '@/components/jornada/InicioJornada'
import { getAjudaPublica, getArtigosPublicos } from '@/lib/conteudo/queries'

import { metadataJornada } from '../metadata'

export const metadata = metadataJornada('Bem-vindo')

export default async function JornadaBemVindoPage() {
  const [artigos, ajuda] = await Promise.all([getArtigosPublicos(), getAjudaPublica()])

  return <InicioJornada capitulos={artigos} canaisEmergencia={ajuda.canais} />
}
