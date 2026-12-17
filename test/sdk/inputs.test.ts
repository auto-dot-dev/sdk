import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { AutoDev, type AprOptions, type ListingsFilters, type PaymentOptions } from '../../src/index'

const auto = new AutoDev({ apiKey: 'ad_sk_test123' })
const VIN = '1HGCM82633A004352'

/** The URL one SDK call asks for, without the host. */
async function sent(call: () => Promise<unknown>): Promise<string> {
  const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response('{}', { status: 200 }))
  await call()
  return decodeURIComponent(String(fetchSpy.mock.calls.at(-1)![0]).replace('https://api.auto.dev', ''))
}

afterEach(() => {
  vi.restoreAllMocks()
})

describe('listings filters', () => {
  it('sends a list as one comma-separated value, the same as a string', async () => {
    expect(await sent(() => auto.listings({ 'vehicle.make': ['Ford', 'Kia'] }))).toBe('/listings?vehicle.make=Ford,Kia')
    expect(await sent(() => auto.listings({ 'vehicle.make': 'Ford,Kia' }))).toBe('/listings?vehicle.make=Ford,Kia')
  })

  it('takes a dealer id from dealers(), and the used and history filters', async () => {
    expect(
      await sent(() => auto.listings({ dealerId: 'd_1', 'retailListing.used': false, 'history.oneOwner': true })),
    ).toBe('/listings?dealerId=d_1&retailListing.used=false&history.oneOwner=true')
  })

  it('leaves out an undefined filter', async () => {
    expect(await sent(() => auto.listings({ zip: undefined, 'vehicle.doors': 4 }))).toBe('/listings?vehicle.doors=4')
  })

  it('still takes what the types took before the spec changed', () => {
    const anyString: string = 'price:asc'
    const filters: ListingsFilters = {
      sort: anyString,
      includeUnpriced: anyString,
      includes: anyString,
      createdAt: '2026-06',
      updatedAt: '2026-06',
      'vehicle.drivetrain': 'AWD',
    }
    expect(filters.sort).toBe('price:asc')
  })
})

describe('VIN endpoint options', () => {
  it('decode and specs take ambiguity', async () => {
    expect(await sent(() => auto.decode(VIN, { ambiguity: true }))).toBe(`/vin/${VIN}?ambiguity=true`)
    expect(await sent(() => auto.specs(VIN, { ambiguity: true }))).toBe(`/specs/${VIN}?ambiguity=true`)
  })

  it('build takes includeStandard and ambiguity', async () => {
    expect(await sent(() => auto.build(VIN, { includeStandard: true, ambiguity: true }))).toBe(
      `/build/${VIN}?includeStandard=true&ambiguity=true`,
    )
  })

  it('build sends array only when on: the API reads ?array=false as on', async () => {
    expect(await sent(() => auto.build(VIN, { array: true }))).toBe(`/build/${VIN}?array=true`)
    expect(await sent(() => auto.build(VIN, { array: false }))).toBe(`/build/${VIN}`)
  })

  it('recalls takes international, openRecalls takes recalls', async () => {
    expect(await sent(() => auto.recalls(VIN, { international: false }))).toBe(`/recalls/${VIN}?international=false`)
    expect(await sent(() => auto.openRecalls(VIN, { recalls: true }))).toBe(`/openrecalls/${VIN}?recalls=true`)
  })

  it('taxes takes taxDocFee, tco fromZip, apr vehicleAge', async () => {
    expect(await sent(() => auto.taxes(VIN, { taxDocFee: false }))).toBe(`/taxes/${VIN}?taxDocFee=false`)
    expect(await sent(() => auto.tco(VIN, { fromZip: '78757' }))).toBe(`/tco/${VIN}?fromZip=78757`)
    expect(await sent(() => auto.apr(VIN, { vehicleAge: 3 }))).toBe(`/apr/${VIN}?vehicleAge=3`)
  })

  it('payments takes loanTerm, and still the older term', async () => {
    expect(await sent(() => auto.payments(VIN, { loanTerm: 60, interestRate: 5.9 }))).toBe(
      `/payments/${VIN}?loanTerm=60&interestRate=5.9`,
    )
    expect(await sent(() => auto.payments(VIN, { term: 60 }))).toBe(`/payments/${VIN}?term=60`)
    expectTypeOf<PaymentOptions['term']>().toEqualTypeOf<number | undefined>()
  })

  it('apr still takes vehicleMileage as a string', () => {
    expectTypeOf<AprOptions['vehicleMileage']>().toEqualTypeOf<number | string | undefined>()
  })
})
