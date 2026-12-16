import { AutoDevClient } from '../core/client'
import type {
  AprOptions,
  AutoDevClientOptions,
  AutoDevResponse,
  BuildOptions,
  DecodeOptions,
  ListingsFilters,
  OpenRecallsOptions,
  PaymentOptions,
  RecallsOptions,
  SpecsOptions,
  TaxOptions,
  TcoOptions,
} from '../core/types'
import type { BuildListsResult, BuildResult } from '../core/types.build'
import type { BulkDecodeOptions, BulkResponse } from '../core/types.bulk'
import type { Dealer, DealerSearchFilters, DealerSearchResponse } from '../core/types.dealers'
import type { IncentivesFilters, IncentivesOptions, IncentivesResponse } from '../core/types.incentives'
import type { ValuationOptions, ValuationsResponse } from '../core/types.valuations'

/** Options as query params; undefined values are left out, a list becomes one comma-separated value. */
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

  async decode(vin: string, options?: DecodeOptions): Promise<AutoDevResponse<unknown>> {
    return this.client.request('decode', { vin, query: toQuery(options) })
  }

  async photos(vin: string): Promise<AutoDevResponse<unknown>> {
    return this.client.request('photos', { vin })
  }

  async listings(filters?: ListingsFilters): Promise<AutoDevResponse<unknown>> {
    return this.client.request('listings', { query: toQuery(filters) })
  }

  async specs(vin: string, options?: SpecsOptions): Promise<AutoDevResponse<unknown>> {
    return this.client.request('specs', { vin, query: toQuery(options) })
  }

  /**
   * The 200 build or, when no record builds the VIN, the 207 partial answer; see `isPartialBuild`.
   * With `array: true`, options and colors are lists.
   */
  async build(vin: string, options: BuildOptions & { array: true }): Promise<AutoDevResponse<BuildListsResult>>
  async build(vin: string, options?: BuildOptions & { array?: false }): Promise<AutoDevResponse<BuildResult>>
  async build(vin: string, options?: BuildOptions): Promise<AutoDevResponse<BuildResult | BuildListsResult>>
  async build(vin: string, options?: BuildOptions): Promise<AutoDevResponse<BuildResult | BuildListsResult>> {
    return this.client.request('build', { vin, query: toQuery(options) })
  }

  async recalls(vin: string, options?: RecallsOptions): Promise<AutoDevResponse<unknown>> {
    return this.client.request('recalls', { vin, query: toQuery(options) })
  }

  async payments(vin: string, options?: PaymentOptions): Promise<AutoDevResponse<unknown>> {
    return this.client.request('payments', { vin, query: toQuery(options) })
  }

  async apr(vin: string, options?: AprOptions): Promise<AutoDevResponse<unknown>> {
    return this.client.request('apr', { vin, query: toQuery(options) })
  }

  async tco(vin: string, options?: TcoOptions): Promise<AutoDevResponse<unknown>> {
    return this.client.request('tco', { vin, query: toQuery(options) })
  }

  async openRecalls(vin: string, options?: OpenRecallsOptions): Promise<AutoDevResponse<unknown>> {
    return this.client.request('openRecalls', { vin, query: toQuery(options) })
  }

  async plate(state: string, number: string): Promise<AutoDevResponse<unknown>> {
    return this.client.request('plate', { state, number })
  }

  async taxes(vin: string, options?: TaxOptions): Promise<AutoDevResponse<unknown>> {
    return this.client.request('taxes', { vin, query: toQuery(options) })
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
