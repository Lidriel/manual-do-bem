import type { GlobalConfig } from 'payload'

import { acessoPublico, acessoStaff } from '@/lib/acesso'
import { revalidarConteudo } from '@/lib/revalidacao/revalidar'

export const Duvidas: GlobalConfig = {
  slug: 'duvidas',
  label: 'Dúvidas frequentes',
  admin: {
    group: 'Conteúdo',
    description:
      'Perguntas e respostas da página “Dúvidas frequentes” (/duvidas). Alterações publicadas aparecem sem novo deploy.',
  },
  access: {
    read: acessoPublico,
    update: acessoStaff,
  },
  hooks: {
    afterChange: [
      async ({ context }) => {
        if (context.skipRevalidate) return
        await revalidarConteudo('duvidas')
      },
    ],
  },
  fields: [
    {
      name: 'itens',
      type: 'array',
      required: true,
      minRows: 1,
      label: 'Perguntas e respostas',
      labels: { singular: 'Pergunta', plural: 'Perguntas' },
      fields: [
        {
          name: 'pergunta',
          type: 'text',
          required: true,
          label: 'Pergunta',
          maxLength: 200,
        },
        {
          name: 'resposta',
          type: 'textarea',
          required: true,
          label: 'Resposta',
          maxLength: 1000,
        },
      ],
    },
  ],
}
