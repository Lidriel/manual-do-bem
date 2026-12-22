import type { ComponentProps, ReactNode } from 'react'

type CartaoProps = ComponentProps<'div'> & {
  children: ReactNode
  destaque?: boolean
}

export function Cartao({ children, className = '', destaque = false, ...props }: CartaoProps) {
  return (
    <div
      className={[
        'border bg-superficie p-5',
        destaque ? 'border-2 border-destaque' : 'border border-borda',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    >
      {children}
    </div>
  )
}
