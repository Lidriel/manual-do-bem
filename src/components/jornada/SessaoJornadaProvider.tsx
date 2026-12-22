'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'

import {
  marcarComoLido as marcarComoLidoPuro,
  registrarUltimoCapitulo,
  type ProgressoLeitura,
} from '@/lib/progresso/progresso'
import {
  apagarEstadoLocal,
  gravarEstadoLocal,
  lerEstadoLocal,
  obterStorageLocal,
  type StorageLike,
} from '@/lib/raio-x/armazenamento'
import { normalizarPerfil, perfilTemRespostas, type Perfil } from '@/lib/raio-x/perfil'
import { limparRespostasInativas } from '@/lib/raio-x/perguntas'

type EstadoSessao = {
  carregado: boolean
  consentimento: boolean
  armazenamentoDisponivel: boolean
  perfil: Perfil
  progresso: ProgressoLeitura
}

type SessaoJornada = EstadoSessao & {
  temPerfil: boolean
  /** Conclui o Raio-X gravando no aparelho ou mantendo só em memória. */
  concluirRaioX: (perfil: Perfil, salvar: boolean) => void
  marcarLido: (slug: string) => void
  registrarCapituloAberto: (slug: string) => void
  limparPerfil: () => void
  /** Apaga perfil e progresso do aparelho. Retorna `true` se limpou tudo. */
  apagarTudo: () => boolean
}

const Contexto = createContext<SessaoJornada | null>(null)

const ESTADO_INICIAL: EstadoSessao = {
  carregado: false,
  consentimento: false,
  armazenamentoDisponivel: false,
  perfil: {},
  progresso: { lidos: [] },
}

export function SessaoJornadaProvider({ children }: { children: ReactNode }) {
  const [estado, setEstado] = useState<EstadoSessao>(ESTADO_INICIAL)
  const estadoRef = useRef<EstadoSessao>(ESTADO_INICIAL)
  const storageRef = useRef<StorageLike | null>(null)

  // Estado e ref andam juntos para que ações em sequência leiam o valor mais recente.
  const atualizar = useCallback((calcular: (atual: EstadoSessao) => EstadoSessao) => {
    const anterior = estadoRef.current
    const proximo = calcular(anterior)
    if (proximo === anterior) return
    estadoRef.current = proximo
    setEstado(proximo)
  }, [])

  useEffect(() => {
    const storage = obterStorageLocal()
    storageRef.current = storage
    const salvo = lerEstadoLocal(storage)
    atualizar(() => ({
      carregado: true,
      consentimento: salvo.consentimento,
      armazenamentoDisponivel: storage !== null,
      perfil: salvo.perfil,
      progresso: salvo.progresso,
    }))
  }, [atualizar])

  // Retorna `null` quando não deveria gravar (sem consentimento), `true`/`false` quando tentou.
  const persistir = useCallback(
    (consentimento: boolean, perfil: Perfil, progresso: ProgressoLeitura): boolean | null => {
      if (!consentimento) return null
      return gravarEstadoLocal(storageRef.current, {
        consentimento: true,
        perfil,
        progresso,
      })
    },
    [],
  )

  const concluirRaioX = useCallback(
    (entrada: Perfil, salvar: boolean) => {
      atualizar((atual) => {
        const perfil = limparRespostasInativas(normalizarPerfil(entrada))

        if (!salvar) {
          return { ...atual, consentimento: false, perfil }
        }

        const gravou = persistir(true, perfil, atual.progresso)
        return {
          ...atual,
          consentimento: true,
          perfil,
          armazenamentoDisponivel: gravou === true,
        }
      })
    },
    [atualizar, persistir],
  )

  const aplicarProgresso = useCallback(
    (calcular: (progresso: ProgressoLeitura) => ProgressoLeitura) => {
      atualizar((atual) => {
        if (!atual.carregado) return atual
        const progresso = calcular(atual.progresso)
        if (progresso === atual.progresso) return atual
        const gravou = persistir(atual.consentimento, atual.perfil, progresso)
        return {
          ...atual,
          progresso,
          armazenamentoDisponivel: gravou === null ? atual.armazenamentoDisponivel : gravou,
        }
      })
    },
    [atualizar, persistir],
  )

  const marcarLido = useCallback(
    (slug: string) => aplicarProgresso((progresso) => marcarComoLidoPuro(progresso, slug)),
    [aplicarProgresso],
  )

  const registrarCapituloAberto = useCallback(
    (slug: string) => aplicarProgresso((progresso) => registrarUltimoCapitulo(progresso, slug)),
    [aplicarProgresso],
  )

  const limparPerfil = useCallback(() => {
    atualizar((atual) => {
      const gravou = persistir(atual.consentimento, {}, atual.progresso)
      return {
        ...atual,
        perfil: {},
        armazenamentoDisponivel: gravou === null ? atual.armazenamentoDisponivel : gravou,
      }
    })
  }, [atualizar, persistir])

  const apagarTudo = useCallback((): boolean => {
    const storage = storageRef.current
    const apagouStorage = apagarEstadoLocal(storage)
    atualizar((atual) => ({
      ...atual,
      consentimento: false,
      perfil: {},
      progresso: { lidos: [] },
      armazenamentoDisponivel: storage !== null,
    }))
    return storage === null || apagouStorage
  }, [atualizar])

  const valor = useMemo<SessaoJornada>(
    () => ({
      ...estado,
      temPerfil: perfilTemRespostas(estado.perfil),
      concluirRaioX,
      marcarLido,
      registrarCapituloAberto,
      limparPerfil,
      apagarTudo,
    }),
    [estado, concluirRaioX, marcarLido, registrarCapituloAberto, limparPerfil, apagarTudo],
  )

  return <Contexto.Provider value={valor}>{children}</Contexto.Provider>
}

export function useSessaoJornada(): SessaoJornada {
  const contexto = useContext(Contexto)
  if (!contexto) {
    throw new Error('useSessaoJornada precisa estar dentro de SessaoJornadaProvider.')
  }
  return contexto
}
