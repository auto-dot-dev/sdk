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

/** A command whose help line is the endpoint's description and whose flags are its query inputs. */
function apiCommand(
  endpoint: EndpointName,
  def: Omit<CommandDef, 'description' | 'endpointKey' | 'queryParams'>,
): CommandDef {
  const inputs = ENDPOINT_INPUTS[endpoint].filter((input) => input.in === 'query')
  return {
    ...def,
    description: ENDPOINTS[endpoint].description,
    endpointKey: endpoint,
    extraOptions: [...(def.extraOptions ?? []), ...inputs.map(toOption)],
    queryParams: Object.fromEntries(inputs.map((input) => [input.name, input.apiParam ?? input.name])),
  }
}

// prettier-ignore
const commands: CommandDef[] = [
  // VIN commands
  apiCommand('decode',      { name: 'decode' }),
  apiCommand('photos',      { name: 'photos' }),
  apiCommand('specs',       { name: 'specs' }),
  apiCommand('build',       { name: 'build' }),
  apiCommand('recalls',     { name: 'recalls' }),
  apiCommand('openRecalls', { name: 'open-recalls' }),
  apiCommand('payments',    { name: 'payments' }),
  apiCommand('apr',         { name: 'apr',
    // The API takes these three from the VIN; the flags stay so that old scripts still run
    extraOptions: [
      { flags: '--year <year>',   description: 'Ignored: taken from the VIN' },
      { flags: '--make <make>',   description: 'Ignored: taken from the VIN' },
      { flags: '--model <model>', description: 'Ignored: taken from the VIN' },
    ],
  }),
  apiCommand('tco',         { name: 'tco' }),
  apiCommand('taxes',       { name: 'taxes' }),
  apiCommand('valuations',  { name: 'values' }),

  // Multi-arg command
  apiCommand('plate', { name: 'plate',
    args: [{ name: 'state', desc: 'Two-letter state abbreviation' }, { name: 'plate', desc: 'License plate number' }],
  }),

  // Listings — optional VIN for single lookup, or search with filters
  apiCommand('listings', { name: 'listings',
    args: [{ name: 'vin', desc: 'VIN (optional — omit to search)', optional: true }],
  }),

  // Dealers — an id reads one dealer, filters search
  apiCommand('dealers', { name: 'dealers',
    args: [{ name: 'id', desc: 'Dealer id, e.g. d_0050e3915c8f3cdf (optional — omit to search)', optional: true }],
  }),

  // Incentives — by VIN, or by make and model
  apiCommand('incentives', { name: 'incentives',
    args: [{ name: 'vin', desc: 'VIN (optional — omit to search by --make)', optional: true }],
  }),

  // POST with a JSON body
  apiCommand('bulkDecode', { name: 'bulk-decode',
    args: [{ name: 'vins', desc: 'VINs, separated by spaces or commas', variadic: true }],
    bodyArg: 'vins',
  }),

  // No-arg command
  apiCommand('usage', { name: 'usage', args: [] }),
]

export function buildApiCommands(): Command[] {
  return commands.map(makeCommand)
}
