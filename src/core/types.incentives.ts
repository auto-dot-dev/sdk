/**
 * GET /incentives/{vin} and GET /incentives?make=&model=. The OpenAPI spec at api.auto.dev/openapi leaves both out,
 * so `pnpm generate` has nothing to emit. Hand-maintained from apis lib/openapi-public (getVehicleIncentives,
 * searchIncentives and the Incentive* component schemas) until the spec publishes them.
 */

/** Options for `incentives(vin, options)`. */
export interface IncentivesOptions {
  /** US ZIP code the offers apply in. Defaults to the ZIP code of the location the request comes from. */
  zip?: string
}

/** Filters for `incentives(filters)`: the offers on a make, or on a make and model. */
export interface IncentivesFilters extends IncentivesOptions {
  /** Make, e.g. Toyota. */
  make: string
  /** Model, e.g. RAV4. Without it, every model of the make. */
  model?: string
  /** Model year. Without it, offers cover last year, this year and next year. */
  year?: number
}

/** A special APR, cash for the buyer, cash paid to the dealer, or any other offer. */
export type IncentiveType = 'apr' | 'cash' | 'dealerCash' | 'other'

/** One manufacturer offer. Fields an offer does not have are absent. */
export interface Incentive {
  /** Model year the offer is for; on a make or make and model request. */
  year?: string
  /** Make the offer is for; on a make or make and model request. */
  make?: string
  /** Model the offer is for; on a make or make and model request. */
  model?: string
  title?: string
  type?: IncentiveType
  /** Cash amount of a rebate, in USD. */
  totalCash?: number
  /** Present when the cash is paid to the dealer rather than the buyer. */
  cashDescription?: string
  /** Special APR, in percent. */
  apr?: number
  /** Term of a financing or lease offer, in months. */
  term?: number
  creditTier?: string
  creditScoreMin?: number
  creditScoreMax?: number
  financing?: boolean
  leasing?: boolean
  /** The inventory the offer applies to, e.g. new. */
  condition?: string
  description?: string
  disclaimer?: string
  /** ISO 8601 date-time. */
  startDate?: string
  /** ISO 8601 date-time. */
  endDate?: string
}

/** The decoded vehicle of a by-VIN request. */
export interface IncentivesVehicle {
  vin: string
  year?: number
  make?: string
  model?: string
  manufacturer?: string
}

/** What `incentives()` resolves with. No current offer is a 404, so `data` is never empty. */
export interface IncentivesResponse {
  /** Present when a VIN was asked for. */
  vehicle?: IncentivesVehicle
  /** The ZIP code the offers apply in. */
  zip: string
  data: Incentive[]
}
