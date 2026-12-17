import type { AprVinParams, BuildVinParams, ListingsParams, PaymentsVinParams } from './types.generated'

export interface AutoDevResponse<T> {
  data: T
  meta: {
    requestId: string
    tier: string
    usage?: { remaining: number }
  }
}

export type ClientType = 'sdk' | 'cli' | 'mcp-stdio'

export interface AutoDevClientOptions {
  apiKey?: string | (() => Promise<string>)
  org?: string
  baseUrl?: string
  raw?: boolean
  clientType?: ClientType
}

// Generated param types under SDK-friendly names. Where the spec narrowed a type that callers already use, the
// older form is still accepted.

/** Filters for `listings()`. A filter that takes several values takes a list, or one comma-separated string. */
export interface ListingsFilters extends Omit<ListingsParams, 'sort' | 'includeUnpriced'> {
  /** `<field>.<direction>`, e.g. `price.asc`: createdAt, updatedAt, price, miles, mileage or year. Default `updatedAt.desc`. */
  sort?: ListingsParams['sort'] | (string & {})
  /** Opt in to listings with `retailListing.price = null`. Off by default. */
  includeUnpriced?: boolean | string
}

export interface PaymentOptions extends PaymentsVinParams {
  /** @deprecated Use `loanTerm`; the API reads both. */
  term?: number
}

export interface AprOptions extends Omit<AprVinParams, 'vehicleMileage'> {
  /** Vehicle mileage. Defaults to 12,000 miles a year of age */
  vehicleMileage?: number | string
}

export interface BuildOptions extends Omit<BuildVinParams, 'array'> {
  /** true answers `options`, `interiorColor` and `exteriorColor` as lists: see `BuildLists`. */
  array?: boolean
}

export type {
  OpenrecallsVinParams as OpenRecallsOptions,
  RecallsVinParams as RecallsOptions,
  SpecsVinParams as SpecsOptions,
  TaxesVinParams as TaxOptions,
  TcoVinParams as TcoOptions,
  VinVinParams as DecodeOptions,
} from './types.generated'
