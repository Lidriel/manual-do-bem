import type { GlobalConfig } from 'payload'

import { acessoPublico, acessoStaff } from '@/lib/acesso'
import { revalidarConteudo } from '@/lib/revalidacao/revalidar'

export const Ajuda: GlobalConfig = {
  slug: 'ajuda',
  label: 'Ajuda e emergência',
  admin: {
    group: 'Conteúdo',
    description:
      'Conteúdo da página de ajuda (/ajuda) e canais usados nos alertas de emergência do Raio-X. Alterações publicadas aparecem sem novo deploy.',
  },
  access: {
    read: acessoPublico,
    update: acessoStaff,
  },
  hooks: {
    afterChange: [
      async ({ context }) => {
        if (context.skipRevalidate) return
        await revalidarConteudo('ajuda')
      },
    ],
  },
  fields: [
    {
      name: 'titulo',
      type: 'text',
      required: true,
      label: 'Título do alerta',
      defaultValue: 'Precisa de ajuda agora?',
      maxLength: 120,
    },
    {
      name: 'texto',
      type: 'textarea',
      required: true,
      label: 'Texto do alerta',
      maxLength: 500,
      admin: {
        description: 'Explica quando a pessoa deve procurar ajuda antes de qualquer conta.',
      },
    },
    {
      name: 'nota',
      type: 'text',
      required: true,
      label: 'Nota do alerta',
      maxLength: 240,
      admin: {
        description: 'Frase curta exibida ao lado do selo de emergência.',
      },
    },
    {
      name: 'primeirosPassos',
      type: 'array',
      required: true,
      minRows: 1,
      label: 'Primeiros passos',
      labels: { singular: 'Passo', plural: 'Passos' },
      fields: [
        {
          name: 'texto',
          type: 'text',
          required: true,
          label: 'Passo',
        },
      ],
    },
    {
      name: 'lembretes',
      type: 'array',
      required: true,
      minRows: 1,
      label: 'Lembretes',
      labels: { singular: 'Lembrete', plural: 'Lembretes' },
      fields: [
        {
          name: 'texto',
          type: 'text',
          required: true,
          label: 'Lembrete',
        },
      ],
    },
    {
      name: 'canais',
      type: 'array',
      required: true,
      minRows: 1,
      label: 'Canais de ajuda',
      labels: { singular: 'Canal', plural: 'Canais' },
      admin: {
        description:
          'Contatos exibidos no alerta de emergência e na página de ajuda. Preencha apenas canais oficiais e confiáveis.',
      },
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'nome',
              type: 'text',
              required: true,
              label: 'Nome do canal',
              maxLength: 140,
            },
            {
              name: 'contato',
              type: 'text',
              required: true,
              label: 'Contato',
              maxLength: 140,
            },
          ],
        },
        {
          name: 'descricao',
          type: 'text',
          label: 'Descrição (opcional)',
          maxLength: 240,
        },
        {
          name: 'href',
          type: 'text',
          label: 'Link (opcional)',
          admin: {
            description: 'Endereço para ligar, acessar ou abrir o canal (ex.: https://...).',
          },
          validate: (valor: string | null | undefined) => {
            if (!valor || valor.trim().length === 0) return true
            return /^(https?:\/\/|tel:|mailto:)/.test(valor.trim())
              ? true
              : 'Informe um link começando com https://, http://, tel: ou mailto:.'
          },
        },
      ],
    },
  ],
}
