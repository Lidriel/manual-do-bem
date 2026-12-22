import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const src = path.join(raiz, 'src')

function listarArquivos(diretorio: string): string[] {
  const arquivos: string[] = []
  for (const entrada of fs.readdirSync(diretorio, { withFileTypes: true })) {
    const completo = path.join(diretorio, entrada.name)
    if (entrada.isDirectory()) {
      arquivos.push(...listarArquivos(completo))
    } else if (/\.(ts|tsx)$/.test(entrada.name)) {
      arquivos.push(completo)
    }
  }
  return arquivos
}

function normalizar(caminho: string) {
  return caminho.split(path.sep).join('/')
}

describe('isolamento de conteúdo fictício e privacidade dos módulos puros', () => {
  it('conteudo-demo só é importado nas rotas de demonstração (jornada e laboratório)', () => {
    const infratores: string[] = []
    for (const arquivo of listarArquivos(src)) {
      const relativo = normalizar(path.relative(src, arquivo))
      if (relativo.startsWith('conteudo-demo/')) continue
      const conteudo = fs.readFileSync(arquivo, 'utf8')
      if (/from\s+['"]@\/conteudo-demo|from\s+['"]\.\.?\/.*conteudo-demo/.test(conteudo)) {
        const permitido =
          relativo.startsWith('app/(frontend)/laboratorio/') ||
          relativo.startsWith('app/(frontend)/(jornada)/')
        if (!permitido) {
          infratores.push(relativo)
        }
      }
    }
    expect(infratores).toEqual([])
  })

  it('módulos puros do Raio-X e do progresso não usam rede, fs, Payload ou ambiente', () => {
    const proibidos: [string, RegExp][] = [
      ['process.env', /process\.env/],
      ['fetch', /\bfetch\s*\(/],
      ['XMLHttpRequest', /XMLHttpRequest/],
      ['node:fs', /['"]node:fs['"]|['"]fs['"]/],
      ['payload', /from\s+['"][^'"]*payload/],
      ['node:', /from\s+['"]node:/],
      ['axios', /from\s+['"]axios['"]/],
    ]

    for (const pasta of ['lib/raio-x', 'lib/progresso']) {
      const arquivos = listarArquivos(path.join(src, pasta)).filter(
        (arquivo) => !arquivo.endsWith('.test.ts'),
      )
      expect(arquivos.length).toBeGreaterThan(0)
      for (const arquivo of arquivos) {
        const conteudo = fs.readFileSync(arquivo, 'utf8')
        for (const [nome, padrao] of proibidos) {
          expect(
            padrao.test(conteudo),
            `${normalizar(path.relative(src, arquivo))} usa ${nome}`,
          ).toBe(false)
        }
      }
    }
  })

  it('topicos.ts não depende de nenhum outro módulo', () => {
    const conteudo = fs.readFileSync(path.join(src, 'lib/raio-x/topicos.ts'), 'utf8')
    expect(conteudo).not.toMatch(/^\s*import\s/m)
  })
})
