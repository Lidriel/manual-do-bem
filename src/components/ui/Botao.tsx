import Link from 'next/link'
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'

export type VarianteBotao = 'primario' | 'secundario' | 'fantasma'

const CLASSES_BASE =
  'inline-flex min-h-11 items-center justify-center gap-2 px-4 py-2.5 text-center text-base font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-destaque disabled:cursor-not-allowed disabled:opacity-60'

const CLASSES_VARIANTE: Record<VarianteBotao, string> = {
  primario: 'bg-destaque text-destaque-texto hover:bg-destaque-forte',
  secundario: 'border border-borda-forte bg-fundo text-texto hover:bg-superficie-alta',
  fantasma:
    'text-destaque underline decoration-borda-forte underline-offset-4 hover:bg-destaque-suave hover:decoration-destaque',
}

export function classesBotao(variante: VarianteBotao = 'primario', className = ''): string {
  return [CLASSES_BASE, CLASSES_VARIANTE[variante], className].filter(Boolean).join(' ')
}

type BotaoProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variante?: VarianteBotao
  children: ReactNode
}

export function Botao({
  variante = 'primario',
  className = '',
  type = 'button',
  ...props
}: BotaoProps) {
  return <button type={type} className={classesBotao(variante, className)} {...props} />
}

type BotaoLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
  href: string
  variante?: VarianteBotao
  externo?: boolean
  children: ReactNode
}

export function BotaoLink({
  href,
  variante = 'primario',
  externo = false,
  className = '',
  children,
  ...props
}: BotaoLinkProps) {
  const classes = classesBotao(variante, className)

  if (externo) {
    return (
      <a href={href} className={classes} target="_blank" rel="noopener noreferrer" {...props}>
        {children}
      </a>
    )
  }

  return (
    <Link href={href} className={classes} {...props}>
      {children}
    </Link>
  )
}
