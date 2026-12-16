import { describe, it, expect } from 'vitest'
import { buildApiCommands } from '../../src/cli/commands'

describe('CLI API Commands', () => {
  it('builds 17 API commands', () => {
    const commands = buildApiCommands()
    expect(commands).toHaveLength(17)
  })

  it('decode command has vin as required argument', () => {
    const commands = buildApiCommands()
    const decode = commands.find((c) => c.name() === 'decode')!
    expect(decode).toBeDefined()
    expect(decode.registeredArguments[0]?.required).toBe(true)
  })

  it('listings command has filter options', () => {
    const commands = buildApiCommands()
    const listings = commands.find((c) => c.name() === 'listings')!
    const optionNames = listings.options.map((o) => o.long)
    expect(optionNames).toContain('--make')
    expect(optionNames).toContain('--year')
    expect(optionNames).toContain('--state')
  })

  it('plate command has state and number as required arguments', () => {
    const commands = buildApiCommands()
    const plate = commands.find((c) => c.name() === 'plate')!
    expect(plate.registeredArguments).toHaveLength(2)
  })

  it('dealers and incentives take an optional positional and their filters', () => {
    const commands = buildApiCommands()
    const dealers = commands.find((c) => c.name() === 'dealers')!
    expect(dealers.registeredArguments[0]?.name()).toBe('id')
    expect(dealers.registeredArguments[0]?.required).toBe(false)
    expect(dealers.options.map((o) => o.long)).toEqual(
      expect.arrayContaining(['--name', '--zip', '--radius', '--make']),
    )
    const incentives = commands.find((c) => c.name() === 'incentives')!
    expect(incentives.registeredArguments[0]?.required).toBe(false)
    expect(incentives.options.map((o) => o.long)).toEqual(expect.arrayContaining(['--make', '--model', '--zip']))
  })

  it('values command has the valuation options', () => {
    const valuations = buildApiCommands().find((c) => c.name() === 'values')!
    expect(valuations.registeredArguments[0]?.required).toBe(true)
    expect(valuations.options.map((o) => o.long)).toEqual(
      expect.arrayContaining(['--mileage', '--condition', '--zip', '--trim', '--style', '--ambiguity']),
    )
  })

  it('apr command still accepts --year, --make and --model, marked as ignored', () => {
    const apr = buildApiCommands().find((c) => c.name() === 'apr')!
    for (const flag of ['--year', '--make', '--model']) {
      expect(apr.options.find((o) => o.long === flag)?.description).toContain('Ignored')
    }
  })

  it('bulk-decode command takes a list of VINs', () => {
    const bulk = buildApiCommands().find((c) => c.name() === 'bulk-decode')!
    expect(bulk.registeredArguments[0]?.variadic).toBe(true)
    expect(bulk.registeredArguments[0]?.required).toBe(true)
  })

  it('open-recalls command exists (hyphenated)', () => {
    const commands = buildApiCommands()
    const openRecalls = commands.find((c) => c.name() === 'open-recalls')
    expect(openRecalls).toBeDefined()
  })

  it('shows each endpoint description as the help line', () => {
    const listings = buildApiCommands().find((c) => c.name() === 'listings')!
    expect(listings.description()).toMatch(/^Search vehicle listings with filters/)
  })
})
