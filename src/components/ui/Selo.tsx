import type { ReactNode } from 'react'

export type VarianteSelo = 'neutro' | 'destaque' | 'alerta' | 'emergencia'

const CLASSES: Record<VarianteSelo, string> = {
  neutro: 'border-borda bg-superficie-alta text-texto-suave',
  destaque: 'border-destaque/40 bg-destaque-suave text-destaque',
  alerta: 'border-alerta-borda bg-alerta-suave text-alerta',
  emergencia: 'border-emergencia-borda bg-emergencia-suave text-emergencia',
}

type SeloProps = {
  children: ReactNode
  variante?: VarianteSelo
  className?: string
}

export function Selo({ children, variante = 'neutro', className = '' }: SeloProps) {
  return (
    <span
      className={[
        'inline-flex w-fit items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold tracking-wide uppercase',
        CLASSES[variante],
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </span>
  )
}
