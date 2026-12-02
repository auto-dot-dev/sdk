/**
 * GET /dealers and GET /dealers/{id}. The OpenAPI spec at api.auto.dev/openapi leaves both out, so `pnpm generate`
 * has nothing to emit. Hand-maintained from apis lib/openapi-public (searchDealers, getDealer and the Dealer*
 * component schemas) until the spec publishes them.
 */

/** Filters for `dealers()`. At least one of name, domain, zip, state or make is required (400 MISSING_FILTER). */
export interface DealerSearchFilters {
  /** Dealer name, or part of it; case-insensitive. */
  name?: string
  /** Dealer website domain, e.g. austinsubaru.com. */
  domain?: string
  /** US ZIP code. */
  zip?: string
  /** Miles around `zip`; needs `zip` (400 MISSING_ZIP without it). */
  radius?: number
  /** Two-letter state code. */
  state?: string
  /** Dealers with at least one current listing of this make. */
  make?: string
  /** Results per page: default 50, up to 200. */
  limit?: number
  /** Results to skip. */
  offset?: number
}

/** One dealer of a search. A field with nothing on file is null. */
export interface DealerSearchResult {
  /** An id that starts with `d_` can be read with `dealer(id)`. */
  id: string
  name?: string | null
  /** Phone number, E.164. */
  phone?: string | null
  /** Website domain. */
  website?: string | null
  /** The same as `website`; kept for earlier callers. */
  domain?: string | null
  street?: string | null
  city?: string | null
  state?: string | null
  zip?: string | null
  country?: string | null
  lat?: number | null
  lon?: number | null
  /** When the dealer was last seen in a listing, UTC. */
  lastSeen: string
  /** URL of the dealer's listings; null when it has no active listing. */
  listings?: string | null
}

/** What `dealers()` resolves with. */
export interface DealerSearchResponse {
  data: DealerSearchResult[]
  /** Number of dealers that match. */
  total: number
  limit: number
  offset: number
}

/** One dealer, as `dealer(id)` resolves with. A field with nothing on file is null; `email` may be absent. */
export interface Dealer {
  id: string
  name?: string | null
  dealerGroupName?: string | null
  /** Phone number, E.164. */
  phone?: string | null
  /** Website domain. */
  website?: string | null
  email?: string | null
  street?: string | null
  city?: string | null
  state?: string | null
  zip?: string | null
  country?: string | null
  lat?: number | null
  lon?: number | null
  /** Metropolitan area code. */
  metro?: string | null
  /** Active listings. */
  totalInventory?: number | null
  newInventory?: number | null
  usedInventory?: number | null
  /** Average price of its new vehicles, USD. */
  avgNewPrice?: number | null
  /** Average price of its used vehicles, USD. */
  avgUsedPrice?: number | null
  /** Average days on market. */
  avgDom?: number | null
  avgDomNew?: number | null
  avgDomUsed?: number | null
  avgUsedMileage?: number | null
}

/** The body of GET /dealers/{id} as the API sends it; what `dealer(id)` resolves with when `raw` is on. */
export interface DealerResponse {
  data: Dealer
}
