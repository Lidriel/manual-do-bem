import type { GlobalConfig } from 'payload'

import { acessoPublico, acessoStaff } from '@/lib/acesso'
import { revalidarConteudo } from '@/lib/revalidacao/revalidar'

export const Sobre: GlobalConfig = {
  slug: 'sobre',
  label: 'Sobre o projeto',
  admin: {
    group: 'Conteúdo',
    description:
      'Conteúdo da página “Sobre o projeto” (/sobre). Alterações publicadas aparecem sem novo deploy.',
  },
  access: {
    read: acessoPublico,
    update: acessoStaff,
  },
  hooks: {
    afterChange: [
      async ({ context }) => {
        if (context.skipRevalidate) return
        await revalidarConteudo('sobre')
      },
    ],
  },
  fields: [
    {
      name: 'paragrafos',
      type: 'array',
      required: true,
      minRows: 1,
      label: 'Parágrafos',
      labels: { singular: 'Parágrafo', plural: 'Parágrafos' },
      fields: [
        {
          name: 'texto',
          type: 'textarea',
          required: true,
          label: 'Texto',
        },
      ],
    },
    {
      name: 'principios',
      type: 'array',
      required: true,
      minRows: 1,
      label: 'Princípios',
      labels: { singular: 'Princípio', plural: 'Princípios' },
      fields: [
        {
          name: 'titulo',
          type: 'text',
          required: true,
          label: 'Título',
          maxLength: 80,
        },
        {
          name: 'texto',
          type: 'textarea',
          required: true,
          label: 'Texto',
          maxLength: 240,
        },
      ],
    },
    {
      name: 'aviso',
      type: 'textarea',
      required: true,
      label: 'Aviso educativo',
      maxLength: 400,
      admin: {
        description: 'Deixa claro que o conteúdo é educativo e não substitui serviços oficiais.',
      },
    },
  ],
}
