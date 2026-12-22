import type { InputHTMLAttributes } from 'react'

type CampoOpcaoProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'value'> & {
  tipo?: 'radio' | 'checkbox'
  name: string
  value: string
  titulo: string
  descricao?: string
}

export function CampoOpcao({
  tipo = 'radio',
  name,
  value,
  titulo,
  descricao,
  id,
  ...props
}: CampoOpcaoProps) {
  const inputId = id ?? `${name}-${value}`

  return (
    <label
      htmlFor={inputId}
      className="group flex min-h-11 cursor-pointer items-start gap-3 border border-borda border-l-4 border-l-transparent bg-superficie p-4 transition-colors hover:border-borda-forte has-[:checked]:border-destaque has-[:checked]:border-l-destaque has-[:checked]:bg-destaque-suave has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-destaque has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-55"
    >
      <input
        id={inputId}
        type={tipo}
        name={name}
        value={value}
        className="mt-1 size-5 shrink-0 accent-destaque"
        {...props}
      />
      <span className="flex flex-col gap-1">
        <span className="font-semibold leading-snug text-texto">{titulo}</span>
        {descricao ? (
          <span className="text-sm leading-relaxed text-texto-suave">{descricao}</span>
        ) : null}
      </span>
    </label>
  )
}
