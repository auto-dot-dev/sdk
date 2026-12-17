import { createAuthHeaders } from '../auth/api-key'
import { AutoDevError, type AutoDevErrorCode } from '../errors'
import { loadConfig } from './config'
import { ENDPOINTS, type EndpointDefinition } from './endpoints'
import { resolveRaw, stripMetadata } from './strip'
import type { AutoDevClientOptions, AutoDevResponse, ClientType } from './types'
import { buildAuthHeaders } from './user-agent'

export { ENDPOINTS } from './endpoints'
export type { AutoDevClientOptions, AutoDevResponse } from './types'

interface RequestParams {
  vin?: string
  state?: string
  number?: string
  plate?: string
  /** A path id, e.g. a dealer id: fills `{id}`, or is appended where the path has none (/dealers → /dealers/{id}). */
  id?: string
  query?: Record<string, string>
  /** JSON body of a POST. */
  body?: unknown
  raw?: boolean
}

/** The API's error bodies: `{ error: string }`, the auth middleware's `{ error: { message } }`, or the envelope `{ error: { error, code } }`. */
interface ErrorBody {
  error?: string | { message?: string; error?: string; code?: string }
  suggestion?: string
  upgradeLink?: string
}

export class AutoDevClient {
  private readonly baseUrl: string
  private readonly apiKeyOrResolver: string | (() => Promise<string>)
  private readonly org?: string
  private readonly raw?: boolean
  private readonly clientType: ClientType

  constructor(options?: AutoDevClientOptions) {
    const apiKey = options?.apiKey ?? process.env.AUTODEV_API_KEY
    if (!apiKey)
      throw new AutoDevError(
        401,
        'UNAUTHORIZED',
        'No API key provided. Pass apiKey in options or set AUTODEV_API_KEY env variable.',
      )
    this.apiKeyOrResolver = apiKey
    this.org = options?.org
    this.baseUrl = options?.baseUrl ?? 'https://api.auto.dev'
    this.raw = options?.raw
    this.clientType = options?.clientType ?? 'sdk'
  }

  private async resolveApiKey(): Promise<string> {
    if (typeof this.apiKeyOrResolver === 'function') {
      return this.apiKeyOrResolver()
    }
    return this.apiKeyOrResolver
  }

  async request<T = unknown>(endpoint: string, params?: RequestParams): Promise<AutoDevResponse<T>> {
    const definition = (ENDPOINTS as Record<string, EndpointDefinition | undefined>)[endpoint]
    if (!definition) {
      throw new AutoDevError(400, 'INVALID_REQUEST', `Unknown endpoint: ${endpoint}`)
    }

    const url = this.buildUrl(definition, params)
    const apiKey = await this.resolveApiKey()
    const hasBody = params?.body !== undefined
    const headers = {
      ...createAuthHeaders({ apiKey, org: this.org }),
      Accept: 'application/json',
      ...(hasBody ? { 'Content-Type': 'application/json' } : {}),
      ...buildAuthHeaders(this.clientType),
    }

    // fetch follows redirects by default and keeps Authorization on a same-origin one: a retired dealer id's 308
    // (GET /dealers/{id}) answers as the dealer that replaced it.
    const response = await fetch(url, {
      method: definition.method,
      headers,
      ...(hasBody ? { body: JSON.stringify(params.body) } : {}),
    })
    const requestId = response.headers.get('x-request-id') ?? ''

    if (!response.ok) {
      const errorBody = (await response.json().catch(() => ({ error: response.statusText }))) as ErrorBody
      const message =
        typeof errorBody.error === 'string'
          ? errorBody.error
          : (errorBody.error?.message ?? errorBody.error?.error ?? response.statusText)
      const code = this.statusToCode(response.status)
      const suggestion = this.getSuggestion(response.status, definition.tier, errorBody.upgradeLink)
      throw new AutoDevError(response.status, code, message, suggestion)
    }

    const rawData = (await response.json()) as T
    const config = loadConfig()
    const isRaw = resolveRaw({
      perRequest: params?.raw,
      consumer: this.raw,
      config: config.raw,
    })
    const data = isRaw ? rawData : (stripMetadata(rawData as Record<string, unknown>, definition.envelope) as T)

    return {
      data,
      meta: {
        requestId,
        tier: definition.tier,
      },
    }
  }

  private buildUrl(definition: EndpointDefinition, params?: RequestParams): string {
    let path = definition.path

    if (params?.vin) {
      if (path.includes('{vin}')) {
        path = path.replace('{vin}', params.vin)
      } else {
        // Append VIN for endpoints like /listings where VIN is optional
        path = `${path}/${params.vin}`
      }
    }
    if (params?.state) {
      path = path.replace('{state}', params.state)
    }
    if (params?.number || params?.plate) {
      path = path.replace('{number}', params.plate ?? params.number!)
    }
    if (params?.id) {
      const id = encodeURIComponent(params.id)
      path = path.includes('{id}') ? path.replace('{id}', id) : `${path}/${id}`
    }

    const url = new URL(path, this.baseUrl)

    if (params?.query) {
      for (const [key, value] of Object.entries(params.query)) {
        const off = value === 'false' && definition.presenceParams?.includes(key)
        if (value !== undefined && !off) {
          url.searchParams.set(key, value)
        }
      }
    }

    return url.toString()
  }

  private statusToCode(status: number): AutoDevErrorCode {
    switch (status) {
      case 400:
        return 'INVALID_REQUEST'
      case 401:
        return 'UNAUTHORIZED'
      case 402:
      case 403:
        return 'PLAN_REQUIRED'
      case 404:
        return 'NOT_FOUND'
      case 429:
        return 'RATE_LIMITED'
      default:
        return 'SERVER_ERROR'
    }
  }

  private getSuggestion(status: number, tier: string, upgradeLink?: string): string | undefined {
    if (status === 401) return 'Check your API key at auto.dev/dashboard/api-keys'
    if (status === 402 || status === 403) {
      const tierName = tier.charAt(0).toUpperCase() + tier.slice(1)
      const link = upgradeLink ?? `https://auto.dev/pricing?tier=${tierName}`
      return `This endpoint requires a ${tierName} plan. Upgrade at ${link} | Manage account: https://auto.dev/dashboard`
    }
    if (status === 429) return 'Rate limit exceeded. Wait and retry, or upgrade your plan for higher limits.'
    return undefined
  }
}
