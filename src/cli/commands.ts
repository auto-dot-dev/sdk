import type { Command } from 'commander'
import { ENDPOINTS, type EndpointName } from '../core/endpoints'
import { ENDPOINT_INPUTS, type EndpointInput } from '../core/inputs'
import { type CommandDef, makeCommand, type OptionDef } from './factory'

const kebab = (name: string) => name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)

function toOption({ name, type, description }: EndpointInput): OptionDef {
  const flag = `--${kebab(name)}`
  if (type === 'boolean')
    return { flags: flag, description: description.replace(/^true (\w)/, (_, c) => c.toUpperCase()) }
  return { flags: `${flag} <${type === 'true|false' ? type : kebab(name)}>`, description }
}

/** A command whose flags are the endpoint's query inputs. */
function apiCommand(endpoint: EndpointName, def: CommandDef): CommandDef {
  const inputs = ENDPOINT_INPUTS[endpoint].filter((input) => input.in === 'query')
  return {
    ...def,
    endpointKey: endpoint,
    extraOptions: [...(def.extraOptions ?? []), ...inputs.map(toOption)],
    queryParams: Object.fromEntries(inputs.map((input) => [input.name, input.apiParam ?? input.name])),
  }
}

// prettier-ignore
const commands: CommandDef[] = [
  // VIN commands
  apiCommand('decode',      { name: 'decode',       description: 'Decode a VIN — returns make, model, year, trim, engine, drivetrain' }),
  apiCommand('photos',      { name: 'photos',       description: 'Get vehicle photos by VIN' }),
  apiCommand('specs',       { name: 'specs',        description: 'Get detailed vehicle specifications by VIN' }),
  apiCommand('build',       { name: 'build',        description: ENDPOINTS.build.description }),
  apiCommand('recalls',     { name: 'recalls',      description: 'Get safety recalls by VIN' }),
  apiCommand('openRecalls', { name: 'open-recalls', description: 'Get open/unresolved recalls by VIN' }),
  apiCommand('payments',    { name: 'payments',     description: 'Calculate monthly payments by VIN' }),
  apiCommand('apr',         { name: 'apr',          description: 'Get interest rates by VIN and credit profile',
    // The API takes these three from the VIN; the flags stay so that old scripts still run
    extraOptions: [
      { flags: '--year <year>',   description: 'Ignored: taken from the VIN' },
      { flags: '--make <make>',   description: 'Ignored: taken from the VIN' },
      { flags: '--model <model>', description: 'Ignored: taken from the VIN' },
    ],
  }),
  apiCommand('tco',         { name: 'tco',          description: 'Calculate total cost of ownership by VIN' }),
  apiCommand('taxes',       { name: 'taxes',        description: 'Estimate taxes and fees by VIN and ZIP code' }),
  apiCommand('valuations',  { name: 'values',       description: 'Get retail, private-party, trade-in and wholesale values by VIN' }),

  // Multi-arg command
  apiCommand('plate', { name: 'plate', description: 'Resolve a license plate to a VIN',
    args: [{ name: 'state', desc: 'Two-letter state abbreviation' }, { name: 'plate', desc: 'License plate number' }],
  }),

  // Listings — optional VIN for single lookup, or search with filters
  apiCommand('listings', { name: 'listings', description: 'Search vehicle listings or look up by VIN',
    args: [{ name: 'vin', desc: 'VIN (optional — omit to search)', optional: true }],
  }),

  // Dealers — an id reads one dealer, filters search
  apiCommand('dealers', { name: 'dealers', description: 'Search dealers, or read one dealer by id',
    args: [{ name: 'id', desc: 'Dealer id, e.g. d_0050e3915c8f3cdf (optional — omit to search)', optional: true }],
  }),

  // Incentives — by VIN, or by make and model
  apiCommand('incentives', { name: 'incentives', description: 'Get current manufacturer incentives by VIN, or by make and model',
    args: [{ name: 'vin', desc: 'VIN (optional — omit to search by --make)', optional: true }],
  }),

  // POST with a JSON body
  apiCommand('bulkDecode', { name: 'bulk-decode', description: 'Decode many VINs in one call (up to 5,000)',
    args: [{ name: 'vins', desc: 'VINs, separated by spaces or commas', variadic: true }],
    bodyArg: 'vins',
  }),

  // No-arg command
  apiCommand('usage', { name: 'usage', description: 'Get account usage statistics', args: [] }),
]

export function buildApiCommands(): Command[] {
  return commands.map(makeCommand)
}
