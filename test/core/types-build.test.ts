import { describe, expect, expectTypeOf, it, vi } from 'vitest'
import {
  AutoDev,
  isPartialBuild,
  type BuildListsResult,
  type BuildPartialResponse,
  type BuildResponse,
  type BuildResult,
  type PartialBuild,
} from '../../src/index'

describe('build() result types', () => {
  it('resolves with the 200 or the 207 shape', async () => {
    const sdk = new AutoDev({ apiKey: 'ad_sk_test123' })
    expectTypeOf(sdk.build('1HGCM82633A004352')).resolves.toHaveProperty('data').toEqualTypeOf<BuildResult>()
    expectTypeOf<BuildResponse['missing']>().toEqualTypeOf<
      | {
          field: 'interiorColor' | 'exteriorColor' | 'options'
          reason: 'no_vin_record' | 'not_yet_available' | 'source_unavailable'
        }[]
      | undefined
    >()
    expectTypeOf<BuildPartialResponse['vehicle']['year']>().toEqualTypeOf<number | undefined>()
    expectTypeOf<{ name: string }>().toExtend<NonNullable<BuildPartialResponse['catalog']>['styles'][number]>()
    expectTypeOf<BuildPartialResponse['build']>().toEqualTypeOf<PartialBuild | null>()
  })

  it('isPartialBuild narrows a 207 so callers never read a null build', async () => {
    const partial: BuildPartialResponse = {
      vehicle: { vin: 'WP1AA2A58JLB02099', year: 2018, make: 'Porsche', model: 'Cayenne' },
      build: null,
      catalog: {
        vinSpecific: false,
        styles: [],
        standardEquipment: [],
        availableOptions: [{ code: null, name: 'Panoramic Roof' }],
        exteriorColors: [],
        interiorColors: [],
      },
      reason: 'no_build_record',
      retryable: false,
    }
    const fetchSpy = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce(
        new Response(JSON.stringify(partial), { status: 207, headers: { 'content-type': 'application/json' } }),
      )

    const { data } = await new AutoDev({ apiKey: 'ad_sk_test123' }).build('WP1AA2A58JLB02099')

    expect(isPartialBuild(data)).toBe(true)
    if (isPartialBuild(data)) {
      expectTypeOf(data.catalog).toEqualTypeOf<BuildPartialResponse['catalog']>()
      expect(data.reason).toBe('no_build_record')
    } else {
      expectTypeOf(data.build.vin).toBeString()
    }
    fetchSpy.mockRestore()
  })

  it('tells a 207 that carries a build of what is certain from a 200', () => {
    // WP1AA2A58JLB02099 as the API answered it on 2026-12-16, catalog shortened
    const partial: BuildPartialResponse = {
      vehicle: { vin: 'WP1AA2A58JLB02099', year: 2018, make: 'Porsche', model: 'Macan', body: 'Suv 4D' },
      build: {
        vin: 'WP1AA2A58JLB02099',
        year: 2018,
        make: 'Porsche',
        model: 'Macan',
        drivetrain: 'All wheel drive',
      },
      missing: [{ field: 'trim', reason: 'no_vin_record' }],
      catalog: null,
      reason: 'no_build_record',
      retryable: false,
    }
    const full = { build: { vin: '1HGCM82633A004352' } } as BuildResponse

    expect(isPartialBuild(partial)).toBe(true)
    expect(isPartialBuild(full)).toBe(false)
  })

  it('keeps a 200 under `build`, with or without `missing`', async () => {
    const build = { vin: '1HGCM82633A004352', year: 2003, make: 'Honda', model: 'Accord' }
    const missing = [{ field: 'options', reason: 'source_unavailable' }]
    const fetchSpy = vi.spyOn(globalThis, 'fetch')
    const sdk = new AutoDev({ apiKey: 'ad_sk_test123' })
    for (const body of [{ build }, { build, missing }]) {
      fetchSpy.mockResolvedValueOnce(new Response(JSON.stringify({ api: {}, links: {}, ...body }), { status: 200 }))
      const { data } = await sdk.build(build.vin)
      expect(data).toEqual(body)
    }
    fetchSpy.mockRestore()
  })

  it('types options and colors as lists when array is on', () => {
    const sdk = new AutoDev({ apiKey: 'ad_sk_test123' })
    const lists = () => sdk.build('1HGCM82633A004352', { array: true })
    expectTypeOf(lists).returns.resolves.toHaveProperty('data').toEqualTypeOf<BuildListsResult>()
    const maps = () => sdk.build('1HGCM82633A004352', { includeStandard: true })
    expectTypeOf(maps).returns.resolves.toHaveProperty('data').toEqualTypeOf<BuildResult>()
  })
})
