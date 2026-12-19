import type { CollectionConfig } from 'payload'
import { acessoPublico, acessoStaff } from '@/lib/acesso'
import { revalidarConteudo } from '@/lib/revalidacao/revalidar'

export const Midia: CollectionConfig = {
  slug: 'midia',
  labels: {
    singular: 'Mídia',
    plural: 'Mídias',
  },
  admin: {
    useAsTitle: 'alt',
    defaultColumns: ['alt', 'filename', 'updatedAt'],
    group: 'Conteúdo',
    description:
      'Imagens do site. O texto alternativo é obrigatório para acessibilidade e não é possível enviar imagem sem ele.',
  },
  upload: {
    mimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/avif'],
    focalPoint: true,
    adminThumbnail: 'miniatura',
    formatOptions: {
      format: 'webp',
      options: { quality: 82 },
    },
    // Variantes finais usadas pelo site (geradas na otimização e guardadas no Vercel Blob).
    imageSizes: [
      {
        name: 'miniatura',
        width: 320,
        height: 320,
        position: 'centre',
        withoutEnlargement: true,
        formatOptions: { format: 'webp', options: { quality: 78 } },
      },
      {
        name: 'cartao',
        width: 640,
        height: 360,
        position: 'centre',
        withoutEnlargement: true,
        formatOptions: { format: 'webp', options: { quality: 80 } },
      },
      {
        name: 'capa',
        width: 1200,
        height: 675,
        position: 'centre',
        withoutEnlargement: true,
        formatOptions: { format: 'webp', options: { quality: 82 } },
      },
    ],
  },
  access: {
    read: acessoPublico,
    create: acessoStaff,
    update: acessoStaff,
    delete: acessoStaff,
  },
  hooks: {
    afterChange: [
      async ({ context }) => {
        if (context.skipRevalidate) return
        await revalidarConteudo('midia')
      },
    ],
    afterDelete: [
      async ({ context }) => {
        if (context.skipRevalidate) return
        await revalidarConteudo('midia')
      },
    ],
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
      label: 'Texto alternativo',
      maxLength: 300,
      admin: {
        description:
          'Descreva objetivamente o que a imagem mostra para quem usa leitor de tela. Ex.: "Pessoa organizando contas em um caderno sobre a mesa".',
      },
      validate: (valor: string | null | undefined) => {
        if (typeof valor !== 'string' || valor.trim().length === 0) {
          return 'Informe um texto alternativo. O envio de imagem sem descrição é bloqueado.'
        }
        return true
      },
    },
    {
      name: 'legenda',
      type: 'text',
      label: 'Legenda (opcional)',
      maxLength: 300,
      admin: {
        description: 'Texto exibido abaixo da imagem, quando fizer sentido.',
      },
    },
  ],
}
