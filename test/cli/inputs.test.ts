import { readFileSync } from 'node:fs'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { buildApiCommands } from '../../src/cli/commands'
import { getEndpointDetail } from '../../src/cli/explore'

const VIN = '1HGCM82633A004352'

/** The URL `auto <args>` asks for, without the host. */
async function sent(name: string, ...args: string[]): Promise<string> {
  const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response('{}', { status: 200 }))
  const command = buildApiCommands().find((c) => c.name() === name)!
  await command.parseAsync(['node', name, ...args, '--json', '--api-key', 'ad_sk_test123'])
  return decodeURIComponent(String(fetchSpy.mock.calls.at(-1)![0]).replace('https://api.auto.dev', ''))
}

beforeEach(() => {
  vi.spyOn(console, 'log').mockImplementation(() => {})
  vi.spyOn(console, 'error').mockImplementation(() => {})
})

afterEach(() => {
  vi.restoreAllMocks()
})

describe('CLI inputs', () => {
  it('listings takes the dealer, condition, color and radius filters', async () => {
    expect(await sent('listings', '--dealer-id', 'd_1', '--used', 'false', '--exterior-color', 'white,black')).toBe(
      '/listings?retailListing.used=false&dealerId=d_1&vehicle.exteriorColor=white,black',
    )
    expect(await sent('listings', '--zip', '78757', '--distance', '25')).toBe('/listings?zip=78757&distance=25')
    expect(await sent('listings', '--vins', `${VIN},1FMCU0G60LUA05025`)).toBe(
      `/listings?vehicle.vin=${VIN},1FMCU0G60LUA05025`,
    )
  })

  it('a flag that only turns something on takes no value', async () => {
    expect(await sent('build', VIN, '--include-standard', '--array')).toBe(
      `/build/${VIN}?includeStandard=true&array=true`,
    )
    expect(await sent('decode', VIN, '--ambiguity')).toBe(`/vin/${VIN}?ambiguity=true`)
    expect(await sent('open-recalls', VIN, '--recalls')).toBe(`/openrecalls/${VIN}?recalls=true`)
  })

  it('an input that means something when false takes true or false', async () => {
    expect(await sent('recalls', VIN, '--international', 'false')).toBe(`/recalls/${VIN}?international=false`)
    expect(await sent('taxes', VIN, '--tax-doc-fee', 'false')).toBe(`/taxes/${VIN}?taxDocFee=false`)
  })

  it('payments takes an interest rate', async () => {
    expect(await sent('payments', VIN, '--loan-term', '60', '--interest-rate', '5.9')).toBe(
      `/payments/${VIN}?loanTerm=60&interestRate=5.9`,
    )
  })

  it('apr does not send the ignored flags', async () => {
    expect(await sent('apr', VIN, '--make', 'Honda', '--zip', '90210')).toBe(`/apr/${VIN}?zip=90210`)
  })
})

describe('inputs against the generated spec types', () => {
  const generated = readFileSync(new URL('../../src/core/types.generated.ts', import.meta.url), 'utf8')

  it.each([
    ['decode', 'VinVinParams'],
    ['listings', 'ListingsParams'],
    ['specs', 'SpecsVinParams'],
    ['build', 'BuildVinParams'],
    ['recalls', 'RecallsVinParams'],
    ['payments', 'PaymentsVinParams'],
    ['apr', 'AprVinParams'],
    ['tco', 'TcoVinParams'],
    ['openRecalls', 'OpenrecallsVinParams'],
    ['taxes', 'TaxesVinParams'],
    ['dealers', 'DealersParams'],
    ['incentives', 'IncentivesParams'],
    ['valuations', 'ValuesVinParams'],
    ['bulkDecode', 'VinBulkParams'],
  ])('%s has every query parameter of %s, and no other', (endpoint, type) => {
    const body = generated.split(`export interface ${type} {\n`)[1]!.split('\n}\n')[0]!
    const inSpec = [...body.matchAll(/^ {2}'?([\w.]+)'?\??:/gm)].map((m) => m[1]!)
    const inputs = getEndpointDetail(endpoint)!.parameters.filter((p) => p.in === 'query')

    expect(inputs.map((p) => p.apiParam ?? p.name).sort()).toEqual(inSpec.sort())
  })
})
