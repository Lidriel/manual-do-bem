import { redirect } from 'next/navigation'

import { ROTAS_JORNADA } from '@/lib/jornada/rotas'

// Compatibilidade: os canais de ajuda passaram a viver em /ajuda.
export default function JornadaEmergenciaPage() {
  redirect(ROTAS_JORNADA.ajuda)
}
