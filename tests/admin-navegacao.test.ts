import { describe, expect, it } from 'vitest'

import { itensAdminPorPapel } from '@/lib/admin/navegacao'
import { SECOES_NAVEGACAO_JORNADA } from '@/lib/jornada/navegacao'

describe('itens administrativos da barra lateral', () => {
  it('admin recebe os seis atalhos na ordem aprovada', () => {
    const itens = itensAdminPorPapel('admin')
    expect(itens.map((item) => item.href)).toEqual([
      '/admin',
      '/admin/collections/midia',
      '/laboratorio',
      '/admin/globals/configuracoes-site',
      '/admin/collections/usuarios',
      '/admin/logout',
    ])
    expect(itens.map((item) => item.rotulo)).toEqual([
      'PAINEL administrativo',
      'MÍDIAS do site',
      'LABORATÓRIO visual',
      'CONFIGURAÇÕES do site',
      'USUÁRIOS do painel',
      'SAIR do painel',
    ])
  })

  it('mantém Laboratório logo abaixo de Mídias no grupo ADMIN', () => {
    const hrefs = itensAdminPorPapel('admin').map((item) => item.href)
    expect(hrefs.indexOf('/laboratorio')).toBe(hrefs.indexOf('/admin/collections/midia') + 1)
  })

  it('editor recebe apenas painel e sair', () => {
    const itens = itensAdminPorPapel('editor')
    expect(itens.map((item) => item.href)).toEqual(['/admin', '/admin/logout'])
  })

  it('visitante sem sessão não recebe atalhos', () => {
    expect(itensAdminPorPapel(null)).toEqual([])
  })

  it('barra lateral do admin reaproveita os mesmos grupos públicos da home', () => {
    const rotulos = SECOES_NAVEGACAO_JORNADA.map((secao) => secao.itens.map((item) => item.rotulo))
    expect(rotulos).toEqual([
      ['BEM-VINDO', 'RAIO-X financeiro'],
      ['seu MANUAL', 'todos os ARTIGOS', 'canais de AJUDA'],
      ['SOBRE o projeto', 'DÚVIDAS frequentes'],
      ['CONFIGURAÇÕES'],
    ])
  })
})
