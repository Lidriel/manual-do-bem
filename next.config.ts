import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const dirname = path.dirname(fileURLToPath(import.meta.url))

const cabecalhosDeSeguranca = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
]

const nextConfig: NextConfig = {
  // Cache Components (Next 16): permite `use cache`, `cacheTag`, `cacheLife` e
  // a assinatura de dois argumentos de `revalidateTag` usada em `/revalidar`.
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    localPatterns: [{ pathname: '/api/midia/file/**' }],
    remotePatterns: [{ protocol: 'https', hostname: '*.public.blob.vercel-storage.com' }],
  },
  turbopack: {
    root: path.resolve(dirname),
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
  async headers() {
    // Headers de segurança não devem bloquear o POST interno em /revalidar.
    // Não há CSP, middleware ou regra de bloqueio para essa rota nesta fase.
    return [
      {
        source: '/:path*',
        headers: cabecalhosDeSeguranca,
      },
    ]
  },
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
