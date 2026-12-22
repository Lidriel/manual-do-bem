'use client'

import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

import { Cartao } from '@/components/ui/Cartao'
import { useSessaoJornada } from '@/components/jornada/SessaoJornadaProvider'
import { rotaInicial } from '@/lib/jornada/rotas'

export default function JornadaInicioPage() {
  const router = useRouter()
  const { carregado, temPerfil } = useSessaoJornada()

  useEffect(() => {
    if (!carregado) return
    router.replace(rotaInicial(temPerfil))
  }, [carregado, temPerfil, router])

  return (
    <Cartao>
      <p className="text-texto-suave">Abrindo o seu manual…</p>
    </Cartao>
  )
}
