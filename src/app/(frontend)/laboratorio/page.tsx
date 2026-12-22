import type { Metadata } from 'next'
import { redirect } from 'next/navigation'

export const instant = false

export const metadata: Metadata = {
  title: 'Laboratório visual',
  robots: {
    index: false,
    follow: false,
  },
}

/** Endereço antigo: o Laboratório agora vive no painel, restrito ao administrador. */
export default function LaboratorioPage() {
  redirect('/admin/laboratorio')
}
