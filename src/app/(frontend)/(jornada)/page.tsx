import { InicioJornada } from '@/components/jornada/InicioJornada'
import { RESUMOS_CAPITULOS_DEMO } from '@/conteudo-demo/capitulos'
import { CANAIS_EMERGENCIA_DEMO } from '@/conteudo-demo/emergencia'

import { metadataJornada } from './metadata'

export const metadata = metadataJornada('Início')

export default function JornadaInicioPage() {
  return (
    <InicioJornada capitulos={RESUMOS_CAPITULOS_DEMO} canaisEmergencia={CANAIS_EMERGENCIA_DEMO} />
  )
}
