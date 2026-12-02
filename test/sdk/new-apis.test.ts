import { createServer, type Server } from 'node:http'
import type { AddressInfo } from 'node:net'
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import {
  AutoDev,
  AutoDevError,
  type AutoDevResponse,
  type BulkResponse,
  type Dealer,
  type DealerSearchResponse,
  type IncentivesResponse,
  isAmbiguousValuation,
  isBulkItemOk,
  type ValuationsResponse,
} from '../../src/index'

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } })

function mockFetch(body: unknown, status = 200) {
  return vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(json(body, status))
}

const auto = new AutoDev({ apiKey: 'ad_sk_test123' })
const VIN = '1FMCU0G60LUA05025'

afterEach(() => {
  vi.restoreAllMocks()
})

describe('dealers', () => {
  it('searches GET /dealers with the filters as query params', async () => {
    const body = { data: [{ id: 'd_1', lastSeen: '2026-11-12 21:00:41.815' }], total: 1, limit: 5, offset: 0 }
    const fetchSpy = mockFetch(body)

    const result = await auto.dealers({ zip: '78757', radius: 25, make: 'Subaru', limit: 5 })

    const [url, init] = fetchSpy.mock.calls[0]!
    expect(url).toBe('https://api.auto.dev/dealers?zip=78757&radius=25&make=Subaru&limit=5')
    expect(init?.method).toBe('GET')
    expect(result.data).toEqual(body)
    expect(result.meta.tier).toBe('growth')
    expectTypeOf(result).toEqualTypeOf<AutoDevResponse<DealerSearchResponse>>()
  })

  it('reads one dealer at GET /dealers/{id} and resolves with the dealer itself', async () => {
    const dealer = { id: 'd_0050e3915c8f3cdf', name: 'Austin Subaru', totalInventory: 609 }
    const fetchSpy = mockFetch({ data: dealer, api: { name: 'auto.dev' } })

    const result = await auto.dealer('d_0050e3915c8f3cdf')

    expect(fetchSpy.mock.calls[0]![0]).toBe('https://api.auto.dev/dealers/d_0050e3915c8f3cdf')
    expect(result.data).toEqual(dealer)
    expectTypeOf(result.data).toEqualTypeOf<Dealer>()
  })

  it('surfaces the message of an error envelope, as INVALID_REQUEST on a 400', async () => {
    mockFetch(
      {
        error: {
          status: 400,
          error: 'At least one of name, domain, zip, state, make is required.',
          code: 'MISSING_FILTER',
          path: '/dealers',
        },
      },
      400,
    )

    const err = await auto.dealers({}).catch((e) => e)

    expect(err).toBeInstanceOf(AutoDevError)
    expect(err.status).toBe(400)
    expect(err.code).toBe('INVALID_REQUEST')
    expect(err.message).toBe('At least one of name, domain, zip, state, make is required.')
  })

  describe('a retired dealer id (308)', () => {
    let server: Server | undefined

    afterEach(() => {
      server?.close()
      server = undefined
    })

    it('follows the redirect to the current id and keeps the auth header', async () => {
      const seen: { url?: string; authorization?: string }[] = []
      server = createServer((req, res) => {
        seen.push({ url: req.url, authorization: req.headers.authorization })
        if (req.url === '/dealers/d_old') {
          res.writeHead(308, { Location: '/dealers/d_new', 'X-Dealer-Id-Retired': 'd_old' }).end()
          return
        }
        res.writeHead(200, { 'content-type': 'application/json' }).end(JSON.stringify({ data: { id: 'd_new' } }))
      })
      await new Promise<void>((resolve) => server!.listen(0, '127.0.0.1', resolve))
      const { port } = server.address() as AddressInfo
      const local = new AutoDev({ apiKey: 'ad_sk_test123', baseUrl: `http://127.0.0.1:${port}` })

      const result = await local.dealer('d_old')

      expect(result.data).toEqual({ id: 'd_new' })
      expect(seen).toEqual([
        { url: '/dealers/d_old', authorization: 'Bearer ad_sk_test123' },
        { url: '/dealers/d_new', authorization: 'Bearer ad_sk_test123' },
      ])
    })
  })
})

describe('incentives', () => {
  it('asks GET /incentives/{vin} for a VIN', async () => {
    const body = { vehicle: { vin: VIN }, zip: '90210', data: [{ title: 'Customer Cash', type: 'cash' }] }
    const fetchSpy = mockFetch(body)

    const result = await auto.incentives(VIN, { zip: '90210' })

    expect(fetchSpy.mock.calls[0]![0]).toBe(`https://api.auto.dev/incentives/${VIN}?zip=90210`)
    expect(result.data.data[0]!.type).toBe('cash')
    expect(result.meta.tier).toBe('scale')
    expectTypeOf(result.data).toEqualTypeOf<IncentivesResponse>()
  })

  it('asks GET /incentives?make=&model= for a make and model', async () => {
    const fetchSpy = mockFetch({ zip: '90210', data: [{ year: '2026', make: 'Toyota', model: 'RAV4', type: 'apr' }] })

    await auto.incentives({ make: 'Toyota', model: 'RAV4', year: 2026 })

    expect(fetchSpy.mock.calls[0]![0]).toBe('https://api.auto.dev/incentives?make=Toyota&model=RAV4&year=2026')
  })

  it('needs a make without a VIN (types)', () => {
    // @ts-expect-error make is required when no VIN is given
    const call = () => auto.incentives({ model: 'RAV4' })
    expect(call).toBeTypeOf('function')
  })
})

describe('valuations', () => {
  it('asks GET /values/{vin} with the options as query params', async () => {
    const body = {
      vehicle: { vin: VIN, year: 2020, make: 'Ford', model: 'Escape', trim: 'SE', style: 'SE 4dr SUV' },
      prices: { retail: 13140, privateParty: 10205, tradeIn: 7905, wholesale: 7120 },
      mileage: 85000,
      mileageSource: 'request',
      condition: 'Average',
      zip: null,
    }
    const fetchSpy = mockFetch(body)

    const result = await auto.valuations(VIN, { mileage: 85000, condition: 'average', ambiguity: true })

    expect(fetchSpy.mock.calls[0]![0]).toBe(
      `https://api.auto.dev/values/${VIN}?mileage=85000&condition=average&ambiguity=true`,
    )
    expect(result.data.prices?.retail).toBe(13140)
    expect(isAmbiguousValuation(result.data)).toBe(false)
    expect(result.meta.tier).toBe('growth')
    expectTypeOf(result.data).toEqualTypeOf<ValuationsResponse>()
  })

  it('tells an ambiguous VIN by prices null and a styles list', async () => {
    mockFetch({
      vehicle: { vin: '1FTEW1EG2FFB97193', year: 2015, make: 'Ford', model: 'F-150' },
      ambiguous: true,
      prices: null,
      mileageSource: 'typical',
      condition: 'Clean',
      zip: null,
      trims: ['XLT'],
      styles: [{ name: 'XLT Crew Cab Pickup', trim: 'XLT', prices: { retail: 7680 } }],
    })

    const { data } = await auto.valuations('1FTEW1EG2FFB97193')

    expect(isAmbiguousValuation(data)).toBe(true)
    if (isAmbiguousValuation(data)) expect(data.styles[0]!.prices.retail).toBe(7680)
  })

  it('throws NOT_FOUND with the API message when no value is on file', async () => {
    mockFetch(
      { error: { status: 404, error: 'No market value on file for this 2027 Honda Civic.', code: 'NO_DATA_FOUND' } },
      404,
    )

    const err = await auto.valuations('2HGFE2F20VH500227').catch((e) => e)

    expect(err.code).toBe('NOT_FOUND')
    expect(err.message).toBe('No market value on file for this 2027 Honda Civic.')
  })
})

describe('bulkDecode', () => {
  const body = {
    bulk: {
      id: 'b1',
      endpoint: 'vin',
      requested: 2,
      answered: 1,
      failed: 1,
      byStatus: { '200': 1, '404': 1 },
      retry: [],
      ms: 412,
    },
    results: [
      { vin: '3GCUDHEL3NG668790', statusCode: 200, make: 'Chevrolet' },
      {
        vin: '1FMUK7DHXSGA27346',
        statusCode: 404,
        error: { status: 404, error: 'VIN not supported', code: 'VIN_NOT_FOUND' },
      },
    ],
  }

  it('POSTs the VINs to /vin/bulk as a JSON body', async () => {
    const fetchSpy = mockFetch(body)

    const result = await auto.bulkDecode<{ make: string }>(['3GCUDHEL3NG668790', '1FMUK7DHXSGA27346'])

    const [url, init] = fetchSpy.mock.calls[0]!
    expect(url).toBe('https://api.auto.dev/vin/bulk')
    expect(init?.method).toBe('POST')
    expect(init?.body).toBe(JSON.stringify({ vins: ['3GCUDHEL3NG668790', '1FMUK7DHXSGA27346'] }))
    const headers = init?.headers as Record<string, string>
    expect(headers['Content-Type']).toBe('application/json')
    expect(headers['Authorization']).toBe('Bearer ad_sk_test123')

    expect(result.data.bulk.failed).toBe(1)
    expect(result.data.results.map(isBulkItemOk)).toEqual([true, false])
    expect(result.data.results[1]!.error?.code).toBe('VIN_NOT_FOUND')
    expect(result.meta.tier).toBe('scale')
    expectTypeOf(result.data).toEqualTypeOf<BulkResponse<{ make: string }>>()
    expectTypeOf(result.data.results[0]!.make).toEqualTypeOf<string | undefined>()
  })

  it('takes one string of VINs and passes ambiguity as a query param', async () => {
    const fetchSpy = mockFetch(body)

    await auto.bulkDecode('3GCUDHEL3NG668790, 1FMUK7DHXSGA27346', { ambiguity: true })

    const [url, init] = fetchSpy.mock.calls[0]!
    expect(url).toBe('https://api.auto.dev/vin/bulk?ambiguity=true')
    expect(init?.body).toBe(JSON.stringify({ vins: '3GCUDHEL3NG668790, 1FMUK7DHXSGA27346' }))
  })

  it('sends no body and no Content-Type on a GET', async () => {
    const fetchSpy = mockFetch({ make: 'Ford' })

    await auto.decode(VIN)

    const init = fetchSpy.mock.calls[0]![1]
    expect(init?.body).toBeUndefined()
    expect((init?.headers as Record<string, string>)['Content-Type']).toBeUndefined()
  })
})
