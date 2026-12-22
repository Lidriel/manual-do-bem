import { describe, expect, it } from 'vitest'

import {
  inserirLaboratorioNoGrupo,
  itensAdminPorPapel,
  type GrupoNavAdmin,
} from '@/lib/admin/navegacao'

const itemLaboratorio = {
  slug: 'laboratorio',
  type: 'custom' as const,
  label: 'Laboratório',
  href: '/laboratorio',
}

describe('itens administrativos da barra lateral pública', () => {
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

  it('editor recebe apenas painel e sair', () => {
    const itens = itensAdminPorPapel('editor')
    expect(itens.map((item) => item.href)).toEqual(['/admin', '/admin/logout'])
  })

  it('visitante sem sessão não recebe atalhos', () => {
    expect(itensAdminPorPapel(null)).toEqual([])
  })
})

describe('inserirLaboratorioNoGrupo', () => {
  it('insere Laboratório logo abaixo de Mídias no grupo Conteúdo', () => {
    const grupos: GrupoNavAdmin[] = [
      {
        label: 'Conteúdo',
        entities: [
          { slug: 'midia', type: 'collections', label: 'Mídias' },
          { slug: 'capitulos', type: 'collections', label: 'Capítulos' },
        ],
      },
      {
        label: 'Administração',
        entities: [
          { slug: 'usuarios', type: 'collections', label: 'Usuários' },
          { slug: 'configuracoes-site', type: 'globals', label: 'Configurações do site' },
        ],
      },
    ]

    const resultado = inserirLaboratorioNoGrupo(grupos, itemLaboratorio)
    expect(resultado.map((grupo) => grupo.label)).toEqual(['Conteúdo', 'Administração'])
    expect(resultado[0].entities.map((entidade) => entidade.slug)).toEqual([
      'midia',
      'laboratorio',
      'capitulos',
    ])
    expect(resultado[1]).toEqual(grupos[1])
  })

  it('encontra o grupo pela âncora mesmo com rótulo diferente', () => {
    const grupos: GrupoNavAdmin[] = [
      { label: 'Content', entities: [{ slug: 'midia', type: 'collections', label: 'Mídias' }] },
    ]
    const resultado = inserirLaboratorioNoGrupo(grupos, itemLaboratorio)
    expect(resultado[0].label).toBe('Content')
    expect(resultado[0].entities.map((entidade) => entidade.slug)).toEqual(['midia', 'laboratorio'])
  })

  it('adiciona ao final quando não há Mídias e cria o grupo quando necessário', () => {
    const semAncora: GrupoNavAdmin[] = [
      { label: 'Conteúdo', entities: [{ slug: 'outro', type: 'collections', label: 'Outro' }] },
    ]
    const resultadoSemAncora = inserirLaboratorioNoGrupo(semAncora, itemLaboratorio)
    expect(resultadoSemAncora[0].entities.map((entidade) => entidade.slug)).toEqual([
      'outro',
      'laboratorio',
    ])

    const resultadoVazio = inserirLaboratorioNoGrupo([], itemLaboratorio)
    expect(resultadoVazio).toEqual([{ label: 'Conteúdo', entities: [itemLaboratorio] }])
  })
})
