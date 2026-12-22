import { postgresAdapter } from '@payloadcms/db-postgres'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import { pt } from '@payloadcms/translations/languages/pt'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { buildConfig } from 'payload'
import sharp from 'sharp'

import { Usuarios } from './collections/Usuarios'
import { Midia } from './collections/Midia'
import { Artigos } from './collections/Artigos'
import { Ajuda } from './globals/Ajuda'
import { Sobre } from './globals/Sobre'
import { Duvidas } from './globals/Duvidas'
import { ConfiguracoesSite } from './globals/ConfiguracoesSite'
import { urlBaseParaRevalidacao } from './lib/revalidacao/revalidar'

const dirname = path.dirname(fileURLToPath(import.meta.url))

const payloadSecret = process.env.PAYLOAD_SECRET
if (!payloadSecret) {
  throw new Error(
    'PAYLOAD_SECRET não definido. Copie .env.example para .env.local e preencha os segredos.',
  )
}

const blobToken = process.env.BLOB_READ_WRITE_TOKEN
const databaseUrl =
  process.env.DATABASE_URL ?? 'postgres://postgres:postgres@localhost:5432/manual_do_bem'

export default buildConfig({
  admin: {
    user: Usuarios.slug,
    theme: 'light',
    importMap: {
      baseDir: path.resolve(dirname, 'app/(payload)/admin'),
    },
    meta: {
      titleSuffix: '— Manual do BEM',
    },
    routes: {
      logout: '/sair',
      account: '/usuarios/account',
    },
    components: {
      Nav: '@/components/admin/NavAdmin',
      graphics: {
        Icon: {
          path: '@/components/admin/MarcaAdmin',
          exportName: 'IconeAdmin',
        },
        Logo: '@/components/admin/MarcaAdmin',
      },
      beforeLogin: ['@/components/admin/LoginAdmin'],
      views: {
        dashboard: {
          Component: '@/components/admin/DashboardAdmin',
        },
        painel: {
          path: '/painel',
          exact: true,
          Component: '@/components/admin/PainelAdminView',
        },
        conteudo: {
          path: '/conteudo',
          exact: true,
          Component: '@/components/admin/ConteudoAdminView',
        },
        laboratorio: {
          path: '/laboratorio',
          exact: true,
          Component: '@/components/admin/LaboratorioAdminView',
        },
        usuarios: {
          path: '/usuarios',
          exact: true,
          Component: '@/components/admin/UsuariosAdminView',
        },
        instrucoes: {
          path: '/instrucoes',
          exact: true,
          Component: '@/components/admin/InstrucoesAdmin',
        },
        conta: {
          path: '/usuarios/account',
          exact: true,
          Component: '@/components/admin/ContaAdminView',
        },
      },
    },
  },
  i18n: {
    supportedLanguages: { pt },
    fallbackLanguage: 'pt',
  },
  collections: [Usuarios, Midia, Artigos],
  globals: [ConfiguracoesSite, Ajuda, Sobre, Duvidas],
  secret: payloadSecret,
  serverURL: urlBaseParaRevalidacao(process.env) ?? undefined,
  telemetry: false,
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: databaseUrl,
      connectionTimeoutMillis: 3000,
      max: 10,
    },
    // Nunca usar push: o schema muda somente por migrações versionadas em src/migrations.
    push: false,
    migrationDir: path.resolve(dirname, 'migrations'),
  }),
  sharp,
  plugins: [
    vercelBlobStorage({
      enabled: Boolean(blobToken),
      token: blobToken,
      collections: {
        // URLs públicas diretas do Blob (aceitas pelo remotePatterns do next/image),
        // em vez do proxy absoluto {serverURL}/api/midia/file/... .
        midia: { disablePayloadAccessControl: true },
      },
      // Mantém as colunas do plugin no schema mesmo sem token (dev/CI/testes).
      alwaysInsertFields: true,
    }),
  ],
})
