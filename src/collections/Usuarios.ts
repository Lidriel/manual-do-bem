import {
  APIError,
  type Access,
  type CollectionBeforeChangeHook,
  type CollectionBeforeDeleteHook,
  type CollectionConfig,
} from 'payload'
import { acessoAdmin, acessoLeituraUsuario, eAdmin, eStaff } from '@/lib/acesso'

/**
 * Sem cadastro público: quando ainda não existe nenhum usuário, a criação do
 * primeiro admin é permitida (fluxo de "primeiro usuário" do Payload). Depois
 * disso apenas administradores podem criar contas.
 */
const acessoCriarUsuario: Access = async ({ req }) => {
  if (eAdmin(req.user)) return true
  if (req.user) return false

  const total = await req.payload.count({
    collection: 'usuarios',
    overrideAccess: true,
    req,
  })
  return total.totalDocs === 0
}

const forcarPapelNoPrimeiroUsuario: CollectionBeforeChangeHook = ({ data, operation, req }) => {
  if (operation === 'create' && !req.user) {
    return { ...data, papel: 'admin' }
  }
  return data
}

const protegerExclusaoDeUsuario: CollectionBeforeDeleteHook = async ({ id, req }) => {
  if (String(req.user?.id) === String(id)) {
    throw new APIError('Você não pode excluir a própria conta.', 400)
  }

  const outrosAdmins = await req.payload.count({
    collection: 'usuarios',
    where: {
      and: [{ papel: { equals: 'admin' } }, { id: { not_equals: id } }],
    },
    overrideAccess: true,
    req,
  })

  if (outrosAdmins.totalDocs === 0) {
    throw new APIError('É necessário manter pelo menos um administrador.', 400)
  }
}

export const Usuarios: CollectionConfig = {
  slug: 'usuarios',
  labels: {
    singular: 'Usuário',
    plural: 'Usuários',
  },
  admin: {
    useAsTitle: 'nome',
    defaultColumns: ['nome', 'email', 'papel', 'updatedAt'],
    group: 'Administração',
    description: 'Equipe com acesso ao painel. Não há cadastro público de leitores.',
    components: {
      beforeList: ['@/components/admin/AtalhoContaAdmin'],
    },
  },
  auth: {
    tokenExpiration: 60 * 60 * 8,
    maxLoginAttempts: 5,
    lockTime: 10 * 60 * 1000,
  },
  access: {
    admin: ({ req: { user } }) => eStaff(user),
    create: acessoCriarUsuario,
    delete: acessoAdmin,
    read: acessoLeituraUsuario,
    update: acessoLeituraUsuario,
  },
  hooks: {
    beforeChange: [forcarPapelNoPrimeiroUsuario],
    beforeDelete: [protegerExclusaoDeUsuario],
  },
  fields: [
    {
      name: 'nome',
      type: 'text',
      required: true,
      label: 'Nome',
      maxLength: 120,
    },
    {
      name: 'papel',
      type: 'select',
      required: true,
      defaultValue: 'editor',
      label: 'Papel',
      options: [
        {
          label: 'Administrador — gerencia tudo, inclusive usuários, laboratório e instruções',
          value: 'admin',
        },
        { label: 'Editor — cria e edita conteúdo e mídia', value: 'editor' },
      ],
      access: {
        // Só admin altera papel; evita que um editor se promova.
        update: ({ req: { user } }) => eAdmin(user),
      },
      admin: {
        description: 'O primeiro usuário criado é sempre administrador.',
      },
    },
  ],
}
