import { AutoDevClient } from '../core/client'
import type {
  AprOptions,
  AutoDevClientOptions,
  AutoDevResponse,
  ListingsFilters,
  PaymentOptions,
  TaxOptions,
  TcoOptions,
} from '../core/types'
import type { BuildResult } from '../core/types.build'
import type { BulkDecodeOptions, BulkResponse } from '../core/types.bulk'
import type { Dealer, DealerSearchFilters, DealerSearchResponse } from '../core/types.dealers'
import type { IncentivesFilters, IncentivesOptions, IncentivesResponse } from '../core/types.incentives'
import type { ValuationOptions, ValuationsResponse } from '../core/types.valuations'

/** Options as query params; undefined values are left out. */
function toQuery(options?: object): Record<string, string> | undefined {
  if (!options) return undefined
  const entries = Object.entries(options).filter(([, v]) => v !== undefined && v !== null)
  return entries.length ? Object.fromEntries(entries.map(([k, v]) => [k, String(v)])) : undefined
}

export class AutoDev {
  private readonly client: AutoDevClient

  constructor(options: AutoDevClientOptions) {
    this.client = new AutoDevClient(options)
  }

  async decode(vin: string): Promise<AutoDevResponse<unknown>> {
    return this.client.request('decode', { vin })
  }

  async photos(vin: string): Promise<AutoDevResponse<unknown>> {
    return this.client.request('photos', { vin })
  }

  async listings(filters?: ListingsFilters): Promise<AutoDevResponse<unknown>> {
    const query = filters ? Object.fromEntries(Object.entries(filters).map(([k, v]) => [k, String(v)])) : undefined
    return this.client.request('listings', { query })
  }

  async specs(vin: string): Promise<AutoDevResponse<unknown>> {
    return this.client.request('specs', { vin })
  }

  /** The 200 build or, when no record builds the VIN, the 207 partial answer; see `isPartialBuild`. */
  async build(vin: string): Promise<AutoDevResponse<BuildResult>> {
    return this.client.request<BuildResult>('build', { vin })
  }

  async recalls(vin: string): Promise<AutoDevResponse<unknown>> {
    return this.client.request('recalls', { vin })
  }

  async payments(vin: string, options?: PaymentOptions): Promise<AutoDevResponse<unknown>> {
    const query = options ? Object.fromEntries(Object.entries(options).map(([k, v]) => [k, String(v)])) : undefined
    return this.client.request('payments', { vin, query })
  }

  async apr(vin: string, options?: AprOptions): Promise<AutoDevResponse<unknown>> {
    const query = options ? Object.fromEntries(Object.entries(options).map(([k, v]) => [k, String(v)])) : undefined
    return this.client.request('apr', { vin, query })
  }

  async tco(vin: string, options?: TcoOptions): Promise<AutoDevResponse<unknown>> {
    const query = options ? Object.fromEntries(Object.entries(options).map(([k, v]) => [k, String(v)])) : undefined
    return this.client.request('tco', { vin, query })
  }

  async openRecalls(vin: string): Promise<AutoDevResponse<unknown>> {
    return this.client.request('openRecalls', { vin })
  }

  async plate(state: string, number: string): Promise<AutoDevResponse<unknown>> {
    return this.client.request('plate', { state, number })
  }

  async taxes(vin: string, options?: TaxOptions): Promise<AutoDevResponse<unknown>> {
    const query = options ? Object.fromEntries(Object.entries(options).map(([k, v]) => [k, String(v)])) : undefined
    return this.client.request('taxes', { vin, query })
  }

  /** Search dealers. At least one of name, domain, zip, state or make is required. */
  async dealers(filters: DealerSearchFilters): Promise<AutoDevResponse<DealerSearchResponse>> {
    return this.client.request<DealerSearchResponse>('dealers', { query: toQuery(filters) })
  }

  /** One dealer by id (`d_…`, from `dealers()`). A retired id answers as the dealer that replaced it. */
  async dealer(id: string): Promise<AutoDevResponse<Dealer>> {
    return this.client.request<Dealer>('dealers', { id })
  }

  /** Current manufacturer incentives: by VIN, or by make (and optionally model and year). */
  async incentives(vin: string, options?: IncentivesOptions): Promise<AutoDevResponse<IncentivesResponse>>
  async incentives(filters: IncentivesFilters): Promise<AutoDevResponse<IncentivesResponse>>
  async incentives(
    vinOrFilters: string | IncentivesFilters,
    options?: IncentivesOptions,
  ): Promise<AutoDevResponse<IncentivesResponse>> {
    if (typeof vinOrFilters === 'string') {
      return this.client.request<IncentivesResponse>('incentives', { vin: vinOrFilters, query: toQuery(options) })
    }
    return this.client.request<IncentivesResponse>('incentives', { query: toQuery(vinOrFilters) })
  }

  /** A VIN's retail, private-party, trade-in and wholesale values; see `isAmbiguousValuation` for `prices: null`. */
  async valuations(vin: string, options?: ValuationOptions): Promise<AutoDevResponse<ValuationsResponse>> {
    return this.client.request<ValuationsResponse>('valuations', { vin, query: toQuery(options) })
  }

  /**
   * Decode many VINs in one call (up to 5,000): a list, or one string split on commas, spaces or new lines.
   * Resolves once every VIN is answered; each item carries its own `statusCode`, so check it per VIN.
   */
  async bulkDecode<T = Record<string, unknown>>(
    vins: string[] | string,
    options?: BulkDecodeOptions,
  ): Promise<AutoDevResponse<BulkResponse<T>>> {
    return this.client.request<BulkResponse<T>>('bulkDecode', { body: { vins }, query: toQuery(options) })
  }

  async usage(): Promise<AutoDevResponse<unknown>> {
    return this.client.request('usage')
  }
}
