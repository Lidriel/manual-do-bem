import Image from 'next/image'

import { getConfiguracoesSite, getUltimaMidia } from '@/lib/conteudo/queries'

export default async function PaginaInicial() {
  const [configuracao, imagem] = await Promise.all([getConfiguracoesSite(), getUltimaMidia()])

  const variante = imagem?.variantes.capa ?? imagem?.variantes.cartao ?? null
  const imagemUrl = variante?.url ?? imagem?.url
  const largura = variante?.width ?? imagem?.width ?? 1200
  const altura = variante?.height ?? imagem?.height ?? 675

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-2xl flex-col gap-10 px-5 py-12 sm:px-8 sm:py-16">
      <header className="flex flex-col gap-4">
        <p className="inline-flex w-fit items-center gap-2 rounded-full border border-borda bg-superficie px-3 py-1 text-sm font-medium text-destaque">
          <span aria-hidden="true" className="size-2 rounded-full bg-destaque" />
          Em construção — Fase 1
        </p>
        <h1 className="text-4xl font-bold tracking-tight text-balance sm:text-5xl">
          {configuracao.nome}
        </h1>
        <p className="text-lg text-texto-suave text-pretty">{configuracao.descricaoCurta}</p>
      </header>

      {imagemUrl && imagem ? (
        <figure className="overflow-hidden rounded-cartao border border-borda bg-superficie">
          <div className="relative aspect-video w-full bg-superficie-alta">
            <Image
              src={imagemUrl}
              alt={imagem.alt}
              width={largura}
              height={altura}
              sizes="(max-width: 720px) 100vw, 672px"
              className="h-full w-full object-cover"
              priority
            />
          </div>
          {imagem.legenda ? (
            <figcaption className="px-4 py-3 text-sm text-texto-suave">{imagem.legenda}</figcaption>
          ) : null}
        </figure>
      ) : (
        <section
          aria-label="Sobre esta etapa"
          className="rounded-cartao border border-borda bg-superficie p-5"
        >
          <h2 className="text-lg font-semibold">A base do Manual do BEM está no ar</h2>
          <p className="mt-2 text-texto-suave">
            Esta é a página mínima da Fase 1: ela já lê as configurações do site e a última imagem
            publicadas pelo painel. Os capítulos, o Raio-X e as páginas de leitura entram nas
            próximas etapas.
          </p>
        </section>
      )}

      <section aria-label="O que vem por aí" className="grid gap-3 sm:grid-cols-3">
        {[
          {
            titulo: 'Raio-X',
            texto:
              'Perguntas curtas que montam um manual pessoal, com prioridade para o que é urgente.',
          },
          {
            titulo: 'Capítulos',
            texto: 'Conteúdo direto, com fontes oficiais e data de revisão, para ler no celular.',
          },
          {
            titulo: 'Privacidade',
            texto: 'Suas respostas ficam só no seu aparelho. Nada de dados sensíveis no servidor.',
          },
        ].map((item) => (
          <article
            key={item.titulo}
            className="rounded-cartao border border-borda bg-superficie p-4"
          >
            <h2 className="font-semibold text-destaque">{item.titulo}</h2>
            <p className="mt-1 text-sm text-texto-suave">{item.texto}</p>
          </article>
        ))}
      </section>

      <footer className="mt-auto border-t border-borda pt-6 text-sm text-texto-suave">
        {configuracao.contato ? (
          <p>
            Contato: <span className="font-medium text-texto">{configuracao.contato}</span>
          </p>
        ) : (
          <p>
            Manual do BEM — educação socioeconômica e financeira, sem promessas de enriquecimento.
          </p>
        )}
      </footer>
    </main>
  )
}
