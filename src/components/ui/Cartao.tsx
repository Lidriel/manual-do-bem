import type { ComponentProps, ReactNode } from 'react'

type CartaoProps = ComponentProps<'div'> & {
  children: ReactNode
  destaque?: boolean
}

export function Cartao({ children, className = '', destaque = false, ...props }: CartaoProps) {
  return (
    <div
      className={[
        'rounded-cartao border bg-superficie p-5 shadow-cartao',
        destaque ? 'border-destaque/40' : 'border-borda',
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
