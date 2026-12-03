import { describe, expect, it } from 'vitest'
import { getAliases, getDoc, listDocs, searchDocs } from '../../src/docs/search'
import * as portable from '../../src/docs/search-portable'

describe('Docs Search', () => {
  it('lists the bundled docs, the new APIs among them', () => {
    const docs = listDocs()
    expect(docs).toEqual(expect.arrayContaining(['vin-decode', 'dealers', 'incentives', 'valuations']))
  })

  it('reads a doc by name, with no docs folder on disk', () => {
    expect(getDoc('dealers')).toContain('/dealers')
    expect(getDoc('incentives')).toContain('/incentives')
  })

  it('reads a doc by its command or tool shortcut', () => {
    expect(getDoc('decode')).toBe(getDoc('vin-decode'))
    expect(getDoc('values')).toBe(getDoc('valuations'))
    expect(getDoc('bulk-decode')).toBe(getDoc('vin-decode'))
    expect(getDoc('bulkDecode')).toBe(getDoc('vin-decode'))
    expect(getAliases().values).toBe('valuations')
  })

  it('finds bulk VIN decode inside the vin-decode doc', () => {
    expect(searchDocs('bulk')[0]!.name).toBe('vin-decode')
  })

  it('getDoc returns null for nonexistent doc', () => {
    expect(getDoc('nonexistent-doc-xyz')).toBeNull()
  })

  it('searchDocs returns empty array for nonexistent term', () => {
    expect(searchDocs('zzzznonexistent')).toEqual([])
  })

  it('is the same search the hosted server uses', () => {
    expect(getDoc).toBe(portable.getDoc)
    expect(searchDocs).toBe(portable.searchDocs)
    expect(listDocs).toBe(portable.listDocs)
  })
})
