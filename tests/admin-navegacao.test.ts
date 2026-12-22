import { describe, expect, it } from 'vitest'

import { decidirAcessoViewAdmin } from '@/lib/admin/acesso-views'
import { itensAdminPorPapel } from '@/lib/admin/navegacao'
import { SECOES_NAVEGACAO_JORNADA } from '@/lib/jornada/navegacao'

describe('itens administrativos da barra lateral', () => {
  it('admin recebe os seis atalhos na ordem aprovada', () => {
    const itens = itensAdminPorPapel('admin')
    expect(itens.map((item) => item.href)).toEqual([
      '/admin/painel',
      '/admin/conteudo',
      '/admin/laboratorio',
      '/admin/usuarios',
      '/admin/instrucoes',
      '/admin/sair',
    ])
    expect(itens.map((item) => item.rotulo)).toEqual([
      'PAINEL administrativo',
      'CONTEÚDOS adaptativos',
      'LABORATÓRIO de design',
      'painel de USUÁRIOS',
      'INSTRUÇÕES administrativas',
      'SAIR',
    ])
  })

  it('mantém Instruções acima de Sair e não expõe Configurações do site', () => {
    const hrefs = itensAdminPorPapel('admin').map((item) => item.href)
    expect(hrefs.indexOf('/admin/instrucoes')).toBe(hrefs.indexOf('/admin/usuarios') + 1)
    expect(hrefs.indexOf('/admin/sair')).toBe(hrefs.indexOf('/admin/instrucoes') + 1)
    expect(hrefs).not.toContain('/admin/globals/configuracoes-site')
    expect(hrefs).not.toContain('/admin/collections/midia')
  })

  it('editor recebe apenas painel e sair', () => {
    const itens = itensAdminPorPapel('editor')
    expect(itens.map((item) => item.href)).toEqual(['/admin/painel', '/admin/sair'])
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

describe('acesso às views administrativas', () => {
  it('envia visitante para o login em qualquer view', () => {
    expect(decidirAcessoViewAdmin({ autenticado: false, admin: false, apenasAdmin: false })).toBe(
      'login',
    )
    expect(decidirAcessoViewAdmin({ autenticado: false, admin: false, apenasAdmin: true })).toBe(
      'login',
    )
  })

  it('permite editor em view aberta a staff e nega em view só de admin', () => {
    expect(decidirAcessoViewAdmin({ autenticado: true, admin: false, apenasAdmin: false })).toBe(
      'permitido',
    )
    expect(decidirAcessoViewAdmin({ autenticado: true, admin: false, apenasAdmin: true })).toBe(
      'negado',
    )
  })

  it('permite admin em todas as views', () => {
    expect(decidirAcessoViewAdmin({ autenticado: true, admin: true, apenasAdmin: false })).toBe(
      'permitido',
    )
    expect(decidirAcessoViewAdmin({ autenticado: true, admin: true, apenasAdmin: true })).toBe(
      'permitido',
    )
  })
})
