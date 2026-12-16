import { Command } from 'commander'
import { ENDPOINTS } from '../core/endpoints'
import { ENDPOINT_INPUTS, type EndpointInput } from '../core/inputs'
import { objectEntries, objectKeys, objectValues } from '../core/utils'
import { accent, brand, dim, formatError, hint, label, tierBadge, value } from './colors'

export interface ExploreEntry {
  name: string
  tier: string
  description: string
  path: string
}

export interface EndpointDetail extends ExploreEntry {
  method: string
  parameters: EndpointInput[]
}

export function getExploreOutput(planFilter?: string): ExploreEntry[] {
  const entries = objectValues(ENDPOINTS).map((ep) => ({
    name: ep.name,
    tier: ep.tier,
    description: ep.description,
    path: ep.path,
  }))

  if (planFilter) {
    return entries.filter((e) => e.tier === planFilter)
  }

  return entries
}

export function getEndpointDetail(name: string): EndpointDetail | null {
  // Find endpoint by name (camelCase key or matching name field)
  const ep = objectValues(ENDPOINTS).find((e) => e.name === name)
  if (!ep) return null

  const key = objectKeys(ENDPOINTS).find((k) => ENDPOINTS[k].name === name)
  const parameters = key ? ENDPOINT_INPUTS[key] : []

  return {
    name: ep.name,
    tier: ep.tier,
    description: ep.description,
    path: ep.path,
    method: ep.method,
    parameters,
  }
}

export function buildExploreCommand(): Command {
  const cmd = new Command('explore')
    .description('Explore available auto.dev API endpoints')
    .argument('[endpoint]', 'Specific endpoint to inspect')
    .option('--plan <tier>', 'Filter by plan tier (starter, growth, scale, auth)')
    .option('--json', 'Output as JSON')
    .action((endpoint, options) => {
      if (endpoint) {
        const detail = getEndpointDetail(endpoint)
        if (!detail) {
          console.error(formatError(`Unknown endpoint: ${endpoint}`))
          process.exit(1)
        }
        if (options.json) {
          console.log(JSON.stringify(detail, null, 2))
        } else {
          console.log(`\n${label(detail.name)} ${tierBadge(detail.tier)}`)
          console.log(`  ${dim(detail.description)}`)
          console.log(`  ${label(detail.method)} ${value(detail.path)}`)
          if (detail.parameters.length > 0) {
            console.log(`\n  ${label('Parameters:')}`)
            for (const p of detail.parameters) {
              const req = p.required ? accent('(required)') : hint('(optional)')
              const mapping = p.apiParam ? `  ${dim('->')}  ${value(p.apiParam)}` : ''
              const loc = p.in === 'query' ? '' : ` ${dim(`[${p.in}]`)}`
              console.log(`    ${label(p.name)}${loc} ${req} ${dim('—')} ${dim(p.description)}${mapping}`)
            }
          }
        }
        return
      }

      const entries = getExploreOutput(options.plan)
      if (options.json) {
        console.log(JSON.stringify(entries, null, 2))
        return
      }

      const tiers: Record<string, ExploreEntry[]> = {}
      for (const e of entries) {
        if (!tiers[e.tier]) tiers[e.tier] = []
        tiers[e.tier]!.push(e)
      }

      for (const [tier, eps] of objectEntries(tiers)) {
        console.log(`\n${tierBadge(tier)}`)
        for (const ep of eps) {
          console.log(`  ${label(ep.name.padEnd(16))} ${value(ep.path.padEnd(28))} ${dim(ep.description)}`)
        }
      }

      console.log(`\n${dim('─'.repeat(50))}`)
      console.log(`  ${brand('auto')} ${label('<endpoint>')}${dim(' .............. make an API call')}`)
      console.log(`  ${brand('auto explore')} ${label('<endpoint>')}${dim(' ...... view parameters')}`)
      console.log(`  ${brand('auto docs')} ${label('<endpoint>')}${dim(' ......... full documentation')}`)
      console.log()
    })

  return cmd
}
