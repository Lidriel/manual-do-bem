import type { Access, Block, CollectionConfig, Field } from 'payload'

import { acessoStaff, eStaff } from '@/lib/acesso'
import { revalidarConteudo } from '@/lib/revalidacao/revalidar'
import { CONDICOES } from '@/lib/raio-x/perfil'
import { EIXOS, TOPICOS } from '@/lib/raio-x/topicos'

function gerarSlug(texto: string): string {
  return texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80)
}

const acessoLeituraArtigo: Access = ({ req: { user } }) => {
  if (eStaff(user)) return true
  return { publicado: { equals: true } }
}

const campoPara: Field = {
  name: 'para',
  type: 'select',
  hasMany: true,
  label: 'Aparece só para quem tem (opcional)',
  admin: {
    description:
      'Deixe vazio para mostrar o trecho para todo mundo. Se marcar uma ou mais condições, o trecho aparece apenas para leitores com pelo menos uma delas (versão adaptativa).',
  },
  options: CONDICOES.map((condicao) => ({
    label: condicao.rotulo,
    value: condicao.id,
  })),
}

const blocoParagrafo: Block = {
  slug: 'paragrafo',
  labels: { singular: 'Parágrafo', plural: 'Parágrafos' },
  fields: [
    {
      name: 'texto',
      type: 'textarea',
      required: true,
      label: 'Texto',
    },
    campoPara,
  ],
}

const blocoFacaAgora: Block = {
  slug: 'facaAgora',
  labels: { singular: 'Faça agora', plural: 'Faça agora' },
  fields: [
    {
      name: 'titulo',
      type: 'text',
      label: 'Título (opcional)',
      maxLength: 120,
    },
    {
      name: 'itens',
      type: 'array',
      required: true,
      minRows: 1,
      label: 'Passos',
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
    campoPara,
  ],
}

const blocoAtencao: Block = {
  slug: 'atencao',
  labels: { singular: 'Atenção', plural: 'Atenção' },
  fields: [
    {
      name: 'titulo',
      type: 'text',
      label: 'Título (opcional)',
      maxLength: 120,
    },
    {
      name: 'texto',
      type: 'textarea',
      required: true,
      label: 'Texto',
    },
    campoPara,
  ],
}

const blocoSaibaMais: Block = {
  slug: 'saibaMais',
  labels: { singular: 'Saiba mais', plural: 'Saiba mais' },
  fields: [
    {
      name: 'titulo',
      type: 'text',
      label: 'Título (opcional)',
      maxLength: 120,
    },
    {
      name: 'texto',
      type: 'textarea',
      required: true,
      label: 'Texto',
    },
    {
      name: 'link',
      type: 'group',
      label: 'Link (opcional)',
      fields: [
        {
          name: 'rotulo',
          type: 'text',
          label: 'Texto do link',
          maxLength: 120,
        },
        {
          name: 'url',
          type: 'text',
          label: 'Endereço (https://...)',
          validate: (valor: string | null | undefined) => {
            if (!valor || valor.trim().length === 0) return true
            return /^https?:\/\//.test(valor.trim())
              ? true
              : 'Informe um endereço começando com http:// ou https://.'
          },
        },
      ],
    },
    campoPara,
  ],
}

export const Artigos: CollectionConfig = {
  slug: 'artigos',
  labels: {
    singular: 'Artigo',
    plural: 'Artigos',
  },
  admin: {
    useAsTitle: 'titulo',
    defaultColumns: ['id', 'titulo', 'eixo', 'publicado', 'updatedAt'],
    group: 'Conteúdo',
    description:
      'Artigos do manual. O número do artigo (ID) aparece na lista e forma o endereço público /artigos/ID. Só artigos marcados como publicados aparecem no site.',
  },
  access: {
    read: acessoLeituraArtigo,
    create: acessoStaff,
    update: acessoStaff,
    delete: acessoStaff,
  },
  hooks: {
    beforeValidate: [
      async ({ data, req }) => {
        if (!data) return data
        if (data.slug || typeof data.titulo !== 'string' || !data.titulo.trim()) return data

        const base = gerarSlug(data.titulo) || 'artigo'
        let slug = base
        const existente = await req.payload.find({
          collection: 'artigos',
          where: { slug: { equals: slug } },
          limit: 1,
          depth: 0,
          overrideAccess: true,
        })
        if (existente.totalDocs > 0) {
          slug = `${base}-${Date.now().toString(36)}`
        }
        return { ...data, slug }
      },
    ],
    afterChange: [
      async ({ doc, previousDoc, context }) => {
        if (context.skipRevalidate) return
        const publicadoAgora = Boolean((doc as { publicado?: unknown })?.publicado)
        const publicadoAntes = Boolean((previousDoc as { publicado?: unknown })?.publicado)
        if (publicadoAgora || publicadoAntes) {
          await revalidarConteudo('artigos')
        }
      },
    ],
    afterDelete: [
      async ({ doc, context }) => {
        if (context.skipRevalidate) return
        if (Boolean((doc as { publicado?: unknown })?.publicado)) {
          await revalidarConteudo('artigos')
        }
      },
    ],
  },
  fields: [
    {
      name: 'titulo',
      type: 'text',
      required: true,
      label: 'Título',
      maxLength: 180,
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      label: 'Slug interno',
      admin: {
        readOnly: true,
        position: 'sidebar',
        description:
          'Gerado automaticamente a partir do título. Não altere: ele mantém o progresso de leitura e os links antigos funcionando.',
      },
    },
    {
      name: 'publicado',
      type: 'checkbox',
      label: 'Publicado',
      defaultValue: false,
      index: true,
      admin: {
        position: 'sidebar',
        description: 'Só artigos publicados aparecem no site público.',
      },
    },
    {
      name: 'autor',
      type: 'text',
      required: true,
      label: 'Autor',
      defaultValue: 'Lidriel',
      maxLength: 120,
    },
    {
      name: 'resumo',
      type: 'textarea',
      required: true,
      label: 'Resumo',
      maxLength: 320,
      admin: {
        description: 'Aparece nos cartões e no topo do artigo. Máximo de 320 caracteres.',
      },
    },
    {
      type: 'row',
      fields: [
        {
          name: 'eixo',
          type: 'select',
          required: true,
          label: 'Eixo',
          options: EIXOS.map((eixo) => ({ label: eixo, value: eixo })),
        },
        {
          name: 'tempoLeituraMinutos',
          type: 'number',
          required: true,
          min: 1,
          max: 120,
          label: 'Tempo de leitura (minutos)',
        },
        {
          name: 'revisadoEm',
          type: 'date',
          required: true,
          label: 'Revisado em',
          admin: {
            date: {
              pickerAppearance: 'dayOnly',
              displayFormat: 'dd/MM/yyyy',
            },
          },
        },
      ],
    },
    {
      name: 'topicos',
      type: 'select',
      hasMany: true,
      required: true,
      label: 'Tópicos',
      options: TOPICOS.map((topico) => ({
        label: `${topico.nome} (${topico.slug})`,
        value: topico.slug,
      })),
      admin: {
        description:
          'Tópicos canônicos usados pelo Raio-X para recomendar o artigo. Selecione ao menos um.',
      },
    },
    {
      name: 'fontes',
      type: 'array',
      required: true,
      minRows: 1,
      label: 'Fontes e referências',
      labels: { singular: 'Fonte', plural: 'Fontes' },
      admin: {
        description: 'O conteúdo educativo precisa de pelo menos uma fonte oficial visível.',
      },
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'orgao',
              type: 'text',
              required: true,
              label: 'Órgão ou instituição',
              maxLength: 160,
            },
            {
              name: 'titulo',
              type: 'text',
              required: true,
              label: 'Título do documento',
              maxLength: 240,
            },
          ],
        },
        {
          name: 'url',
          type: 'text',
          required: true,
          label: 'Endereço (https://...)',
          validate: (valor: string | null | undefined) => {
            if (typeof valor !== 'string' || valor.trim().length === 0) {
              return 'Informe o endereço da fonte.'
            }
            return /^https?:\/\//.test(valor.trim())
              ? true
              : 'Informe um endereço começando com http:// ou https://.'
          },
        },
      ],
    },
    {
      name: 'blocos',
      type: 'blocks',
      required: true,
      minRows: 1,
      label: 'Conteúdo do artigo',
      labels: { singular: 'Bloco', plural: 'Blocos' },
      admin: {
        description:
          'Monte o artigo em blocos. Os trechos com condições marcadas são a base da versão adaptativa futura: hoje eles aparecem filtrados pelo perfil do Raio-X.',
      },
      blocks: [blocoParagrafo, blocoFacaAgora, blocoAtencao, blocoSaibaMais],
    },
  ],
}
