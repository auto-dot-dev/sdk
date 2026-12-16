import { Client } from '@modelcontextprotocol/sdk/client/index.js'
import { InMemoryTransport } from '@modelcontextprotocol/sdk/inMemory.js'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createMcpServer, TOOL_DEFINITIONS } from '../../src/mcp/server'

const VIN = '1HGCM82633A004352'

/** The URL one tool call asks for, without the host. */
async function sent(name: string, args: Record<string, string>): Promise<string> {
  const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response('{}', { status: 200 }))
  const [clientSide, serverSide] = InMemoryTransport.createLinkedPair()
  const client = new Client({ name: 'test', version: '1.0.0' })
  await createMcpServer({ apiKey: 'ad_sk_test123' }).connect(serverSide)
  await client.connect(clientSide)
  await client.callTool({ name, arguments: args })
  await client.close()
  return decodeURIComponent(String(fetchSpy.mock.calls.at(-1)![0]).replace('https://api.auto.dev', ''))
}

const properties = (name: string) => TOOL_DEFINITIONS.find((t) => t.name === name)!.inputSchema.properties

afterEach(() => {
  vi.restoreAllMocks()
})

describe('local MCP inputs', () => {
  it('auto_listings takes a dealer id and the older missing filters', async () => {
    expect(await sent('auto_listings', { dealerId: 'd_1', used: 'true', engine: '2.0L*' })).toBe(
      '/listings?retailListing.used=true&dealerId=d_1&vehicle.engine=2.0L*',
    )
  })

  it('auto_listings looks up one VIN', async () => {
    expect(await sent('auto_listings', { vin: VIN })).toBe(`/listings/${VIN}`)
  })

  it('sends state as a filter where the path has no state', async () => {
    expect(await sent('auto_listings', { state: 'CA' })).toBe('/listings?retailListing.state=CA')
    expect(await sent('auto_dealers', { state: 'TX' })).toBe('/dealers?state=TX')
    expect(await sent('auto_plate', { state: 'CA', plate: 'ABC1234' })).toBe('/plate/CA/ABC1234')
  })

  it('leaves array off when a model answers "false"', async () => {
    expect(await sent('auto_build', { vin: VIN, array: 'false', includeStandard: 'true' })).toBe(
      `/build/${VIN}?includeStandard=true`,
    )
  })

  it('says that colors and engine match the whole value, and what bodyStyle holds', () => {
    const listings = properties('auto_listings')
    expect(listings.exteriorColor!.description).toMatch(/whole/)
    expect(listings.interiorColor!.description).toMatch(/whole/)
    expect(listings.engine!.description).toMatch(/whole/)
    expect(listings.bodyStyle!.description).toMatch(/SUV, Car, Truck/)
    expect(listings.bodyStyle!.description).not.toMatch(/coupe/)
  })
})
