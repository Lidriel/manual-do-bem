import type { BlocoConteudo as BlocoConteudoTipo } from '@/lib/conteudo/tipos'

type BlocoConteudoProps = {
  bloco: BlocoConteudoTipo
}

function IconeAcao() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 shrink-0" fill="none">
      <path
        d="M5 12.5l4.2 4.2L19 7"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function IconeAtencao() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 shrink-0" fill="none">
      <path
        d="M12 4.5l8.5 15h-17L12 4.5z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M12 10v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="12" cy="16.8" r="1" fill="currentColor" />
    </svg>
  )
}

function IconeSaibaMais() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 shrink-0" fill="none">
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="2" />
      <path d="M12 11v5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="12" cy="8" r="1" fill="currentColor" />
    </svg>
  )
}

export function BlocoConteudo({ bloco }: BlocoConteudoProps) {
  if (bloco.tipo === 'paragrafo') {
    return <p className="text-pretty">{bloco.texto}</p>
  }

  if (bloco.tipo === 'facaAgora') {
    return (
      <section className="rounded-cartao border border-destaque/35 border-l-4 border-l-destaque bg-destaque-suave/60 p-5">
        <h2 className="flex items-center gap-2 text-base font-semibold text-destaque">
          <IconeAcao />
          {bloco.titulo ?? 'Faça agora'}
        </h2>
        <ul className="mt-3 flex list-none flex-col gap-2.5 p-0 text-texto">
          {bloco.itens.map((item) => (
            <li key={item} className="flex gap-3">
              <span
                aria-hidden="true"
                className="mt-2.5 size-1.5 shrink-0 rounded-full bg-destaque"
              />
              <span className="text-pretty">{item}</span>
            </li>
          ))}
        </ul>
      </section>
    )
  }

  if (bloco.tipo === 'atencao') {
    return (
      <section className="rounded-cartao border border-alerta-borda border-l-4 border-l-alerta bg-alerta-suave p-5">
        <h2 className="flex items-center gap-2 text-base font-semibold text-alerta">
          <IconeAtencao />
          {bloco.titulo ?? 'Atenção'}
        </h2>
        <p className="mt-2 text-alerta-texto text-pretty">{bloco.texto}</p>
      </section>
    )
  }

  return (
    <aside className="rounded-cartao border border-borda bg-superficie-alta p-5">
      <h2 className="flex items-center gap-2 text-base font-semibold text-texto">
        <IconeSaibaMais />
        {bloco.titulo ?? 'Saiba mais'}
      </h2>
      <p className="mt-2 text-texto-suave text-pretty">{bloco.texto}</p>
      {bloco.link ? (
        <a
          href={bloco.link.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex min-h-11 items-center gap-1.5 rounded-controle text-sm font-semibold text-destaque underline decoration-destaque/50 underline-offset-4 hover:decoration-destaque focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-destaque"
        >
          {bloco.link.rotulo}
          <span aria-hidden="true">↗</span>
        </a>
      ) : null}
    </aside>
  )
}
