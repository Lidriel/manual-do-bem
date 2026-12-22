import type { Metadata } from 'next'

import config from '@payload-config'
import { generatePageMetadata, RootPage } from '@payloadcms/next/views'

import { importMap } from '../importMap'

type Args = {
  params: Promise<{
    segments: string[]
  }>
  searchParams: Promise<{
    [key: string]: string | string[]
  }>
}

// O Payload ainda gera o metadado da rota nativa de logout (e de rotas
// customizadas que não declaram `meta`) como "Not Found"/"Payload". Damos um
// título legível às rotas amigáveis do painel sem alterar o restante.
const TITULOS_AMIGAVEIS: Record<string, string> = {
  painel: 'Painel administrativo',
  conteudo: 'Conteúdos adaptativos',
  laboratorio: 'Laboratório',
  usuarios: 'Painel de usuários',
  instrucoes: 'Instruções administrativas',
  sair: 'Sair',
}

export const generateMetadata = async ({ params, searchParams }: Args): Promise<Metadata> => {
  const { segments } = await params
  const chave = Array.isArray(segments) && segments.length === 1 ? segments[0] : undefined
  if (chave && TITULOS_AMIGAVEIS[chave]) {
    return { title: `${TITULOS_AMIGAVEIS[chave]} — Manual do BEM` }
  }
  return generatePageMetadata({ config, params: Promise.resolve({ segments }), searchParams })
}

const Page = ({ params, searchParams }: Args) =>
  RootPage({ config, params, searchParams, importMap })

export default Page
