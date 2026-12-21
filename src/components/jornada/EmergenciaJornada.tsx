import { AlertaEmergencia } from '@/components/conteudo/AlertaEmergencia'
import { BotaoLink } from '@/components/ui/Botao'
import { Cartao } from '@/components/ui/Cartao'
import { Selo } from '@/components/ui/Selo'
import type { CanalEmergencia, CapituloResumo } from '@/lib/conteudo/tipos'
import { ROTAS_JORNADA } from '@/lib/jornada/rotas'

type EmergenciaJornadaProps = {
  conteudo: {
    titulo: string
    texto: string
    nota: string
    primeirosPassos: string[]
    lembretes: string[]
  }
  canais: CanalEmergencia[]
  capituloSocorro?: CapituloResumo
}

export function EmergenciaJornada({ conteudo, canais, capituloSocorro }: EmergenciaJornadaProps) {
  return (
    <div className="flex flex-col gap-8">
      <AlertaEmergencia
        titulo={conteudo.titulo}
        texto={conteudo.texto}
        canais={canais}
        nota={conteudo.nota}
        hrefSocorro={capituloSocorro ? ROTAS_JORNADA.capitulo(capituloSocorro.slug) : undefined}
        rotuloSocorro="Ler capítulo de socorro"
      />

      <section aria-labelledby="titulo-primeiros-passos" className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <Selo>Enquanto busca ajuda</Selo>
          <h2
            id="titulo-primeiros-passos"
            className="font-titulo text-2xl font-semibold text-texto"
          >
            Primeiros passos
          </h2>
        </div>
        <ol className="flex list-none flex-col gap-3 p-0">
          {conteudo.primeirosPassos.map((passo, indice) => (
            <li key={passo}>
              <Cartao className="flex items-start gap-3 p-4">
                <span
                  aria-hidden="true"
                  className="grid size-7 shrink-0 place-items-center rounded-full bg-destaque font-titulo text-sm font-bold text-destaque-texto"
                >
                  {indice + 1}
                </span>
                <p className="leading-relaxed text-texto text-pretty">{passo}</p>
              </Cartao>
            </li>
          ))}
        </ol>
      </section>

      <Cartao className="flex flex-col gap-3">
        <h2 className="font-titulo text-xl font-semibold text-texto">Lembretes</h2>
        <ul className="flex list-none flex-col gap-2 p-0 text-sm leading-relaxed text-texto-suave">
          {conteudo.lembretes.map((lembrete) => (
            <li key={lembrete} className="flex gap-2">
              <span aria-hidden="true" className="text-destaque">
                •
              </span>
              <span>{lembrete}</span>
            </li>
          ))}
        </ul>
      </Cartao>

      {capituloSocorro ? (
        <Cartao className="flex flex-col gap-3" destaque>
          <Selo variante="destaque">Capítulo de socorro</Selo>
          <h2 className="font-titulo text-2xl leading-tight font-semibold text-texto text-balance">
            {capituloSocorro.titulo}
          </h2>
          <p className="text-texto-suave text-pretty">{capituloSocorro.resumo}</p>
          <div>
            <BotaoLink href={ROTAS_JORNADA.capitulo(capituloSocorro.slug)} variante="secundario">
              Ler capítulo de socorro
            </BotaoLink>
          </div>
        </Cartao>
      ) : null}

      <p className="text-sm leading-relaxed text-texto-suave">
        Esta página de demonstração não substitui os serviços de emergência, CRAS, Defensoria,
        Procon ou serviços de saúde. Em uma emergência real, procure os canais oficiais da sua
        cidade.
      </p>
    </div>
  )
}
