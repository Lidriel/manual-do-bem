import type { CanalEmergencia } from '@/lib/conteudo/tipos'

import { BotaoLink } from '../ui/Botao'
import { Selo } from '../ui/Selo'

type AlertaEmergenciaProps = {
  titulo: string
  texto: string
  canais: CanalEmergencia[]
  nota?: string
  hrefSocorro?: string
  rotuloSocorro?: string
}

function IconeAlerta() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6 shrink-0" fill="none">
      <path
        d="M12 3.8l9 15.7H3L12 3.8z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M12 9.5v4.2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="12" cy="16.5" r="1.1" fill="currentColor" />
    </svg>
  )
}

export function AlertaEmergencia({
  titulo,
  texto,
  canais,
  nota,
  hrefSocorro,
  rotuloSocorro = 'Ver capítulo de socorro',
}: AlertaEmergenciaProps) {
  return (
    <aside
      aria-label="Alerta de emergência"
      className="flex flex-col gap-4 rounded-cartao border-2 border-emergencia-borda bg-emergencia-suave p-5 text-emergencia-texto"
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-emergencia">
          <IconeAlerta />
        </span>
        <Selo variante="emergencia">Emergência</Selo>
        {nota ? <span className="text-xs text-emergencia-texto/80">{nota}</span> : null}
      </div>

      <div className="flex flex-col gap-2">
        <h2 className="font-titulo text-2xl leading-tight font-semibold text-emergencia-texto text-balance">
          {titulo}
        </h2>
        <p className="text-pretty">{texto}</p>
      </div>

      <ul className="flex list-none flex-col gap-2 p-0">
        {canais.map((canal) => (
          <li
            key={`${canal.nome}-${canal.contato}`}
            className="rounded-controle border border-emergencia-borda/80 bg-fundo/30 px-4 py-3"
          >
            <p className="font-semibold text-emergencia-texto">{canal.nome}</p>
            {canal.href ? (
              <a
                href={canal.href}
                className="inline-flex min-h-11 items-center text-lg font-bold text-emergencia underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emergencia"
              >
                {canal.contato}
              </a>
            ) : (
              <p className="text-lg font-bold text-emergencia">{canal.contato}</p>
            )}
            {canal.descricao ? (
              <p className="mt-1 text-sm text-emergencia-texto/85">{canal.descricao}</p>
            ) : null}
          </li>
        ))}
      </ul>

      {hrefSocorro ? (
        <div>
          <BotaoLink href={hrefSocorro} variante="secundario" className="border-emergencia-borda">
            {rotuloSocorro}
          </BotaoLink>
        </div>
      ) : null}
    </aside>
  )
}
