import type { GlobalConfig } from 'payload'
import { acessoAdmin, acessoPublico } from '@/lib/acesso'
import { revalidarConteudo } from '@/lib/revalidacao/revalidar'

export const ConfiguracoesSite: GlobalConfig = {
  slug: 'configuracoes-site',
  label: 'Configurações do site',
  admin: {
    // Legado: os metadados do site passaram a usar constantes estáticas. O global
    // fica oculto nesta entrega; a remoção física da tabela acontece em outro deploy.
    hidden: true,
    group: 'Administração',
    description:
      'Informações gerais exibidas no site. Alterações publicadas aparecem sem novo deploy.',
  },
  access: {
    read: acessoPublico,
    update: acessoAdmin,
  },
  hooks: {
    afterChange: [
      async ({ context }) => {
        if (context.skipRevalidate) return
        await revalidarConteudo('site')
      },
    ],
  },
  fields: [
    {
      name: 'nome',
      type: 'text',
      required: true,
      label: 'Nome do site',
      defaultValue: 'Manual do BEM',
      maxLength: 80,
    },
    {
      name: 'descricaoCurta',
      type: 'textarea',
      required: true,
      label: 'Descrição curta',
      maxLength: 280,
      defaultValue:
        'Educação socioeconômica e financeira para brasileiros: clareza e direcionamento prático, do que é urgente ao que você quer construir.',
      admin: {
        description: 'Aparece na página inicial e em compartilhamentos. Máximo de 280 caracteres.',
      },
    },
    {
      name: 'contato',
      type: 'text',
      required: false,
      label: 'Contato',
      maxLength: 200,
      admin: {
        description: 'E-mail ou canal público de contato (ex.: contato@manualdobem.com.br).',
      },
    },
  ],
}
