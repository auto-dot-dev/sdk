/**
 * GET /values/{vin}, the Valuations API (the same answer as GET /price/{vin}). The OpenAPI spec at
 * api.auto.dev/openapi leaves it out, so `pnpm generate` has nothing to emit. Hand-maintained from apis
 * lib/openapi-public (getVehiclePrice and the Price* component schemas) until the spec publishes it.
 */

/** A car's condition, best first. The API reads it in any case. */
export type ValuationCondition = 'Excellent' | 'Clean' | 'Average' | 'Rough'

/** Options for `valuations(vin, options)`. */
export interface ValuationOptions {
  /** Odometer reading in whole miles, 0 to 999999. Without it: the newest listing's miles, else the typical mileage. */
  mileage?: number
  /** Without it, Clean. */
  condition?: ValuationCondition | Lowercase<ValuationCondition>
  /** ZIP code to value the car in. Without it, the values are national. */
  zip?: string
  /** The car's trim, to choose among the styles the VIN matches (as listed in `styles[].trim`). */
  trim?: string
  /** The car's style, to choose among the styles the VIN matches: `styles[].name` or its body. */
  style?: string
  /** true allows a single best-guess style for a VIN that matches several, instead of `prices: null` and `styles`. */
  ambiguity?: boolean
}

/** Values in USD, to the nearest $5. A value that is not known is absent, never 0. */
export interface ValuationPrices {
  /** What a dealer asks for the car. */
  retail?: number
  /** What a private seller gets for the car. */
  privateParty?: number
  /** What a dealer pays for the car in trade. */
  tradeIn?: number
  /** What the car brings at a dealer auction. */
  wholesale?: number
}

/** One of the styles an ambiguous VIN matches, with its values. */
export interface ValuationStyle {
  /** Style name (trim and body); send it as `style` to value this style alone. */
  name: string
  trim?: string
  /** Estimated share of this style among current listings of the model and year (0-1). */
  confidence?: number
  prices: ValuationPrices
}

export interface ValuationVehicle {
  vin: string
  year: number
  make: string
  model: string
  /** The trim valued, when one style is; absent when the VIN matches several (see `styles`). */
  trim?: string
  /** The style valued; present with `trim`. */
  style?: string
}

/**
 * What `valuations()` resolves with. A VIN that matches several styles answers `prices: null` and `styles`, each with
 * its own values (see `isAmbiguousValuation`). No value on file is a 404 NO_DATA_FOUND, never a 200 without a price.
 */
export interface ValuationsResponse {
  vehicle: ValuationVehicle
  /** Present (true) when the VIN matches several styles. */
  ambiguous?: boolean
  /** Present (true) when more than one model year fits the VIN. */
  yearAmbiguous?: boolean
  /** Every model year that fits the VIN; present when ambiguous or yearAmbiguous. */
  years?: number[]
  prices: ValuationPrices | null
  /** The miles the values are at. */
  mileage?: number
  /** Where `mileage` came from: the request, the newest listing held for the VIN, or the typical mileage. */
  mileageSource: 'request' | 'listing' | 'typical'
  /** The condition the values are at. Null when the values are an estimate that is not by condition. */
  condition: ValuationCondition | null
  /** The ZIP code the values are for. Null for national values. */
  zip: string | null
  /** Present only when the VIN matches more than one style: every trim among them, most likely first. */
  trims?: string[]
  /** Present only when the VIN matches more than one style: each with its own values, most likely first. */
  styles?: ValuationStyle[]
}

/** True when the VIN matched several styles: read `styles`, or ask again with `trim`, `style` or `ambiguity: true`. */
export const isAmbiguousValuation = (
  result: ValuationsResponse,
): result is ValuationsResponse & { prices: null; styles: ValuationStyle[] } =>
  result.prices === null && Array.isArray(result.styles)
