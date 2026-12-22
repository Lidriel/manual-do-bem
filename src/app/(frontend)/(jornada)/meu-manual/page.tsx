import { redirect } from 'next/navigation'

import { ROTAS_JORNADA } from '@/lib/jornada/rotas'

// Compatibilidade: o manual pessoal passou a viver em /manual.
export default function JornadaMeuManualPage() {
  redirect(ROTAS_JORNADA.manual)
}
