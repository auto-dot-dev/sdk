/**
 * POST /vin/bulk. The OpenAPI spec at api.auto.dev/openapi leaves every bulk route out, so `pnpm generate` has nothing
 * to emit. Hand-maintained from apis lib/openapi-public/operations/bulkRecalls.ts (bulkDecodeVin) until the spec
 * publishes it.
 */

/** Options for `bulkDecode(vins, options)`. */
export interface BulkDecodeOptions {
  /** As on a single decode, for every VIN: true allows a best-guess style for a VIN that matches several. */
  ambiguity?: boolean
}

/** Counts for the whole call. */
export interface BulkSummary {
  /** This call, as each VIN's usage row names it. */
  id: string
  endpoint: string
  /** VINs asked, each once. */
  requested: number
  /** VINs answered with a 2xx: the VINs billed. */
  answered: number
  /** VINs answered with an error. */
  failed: number
  /** VINs per status. */
  byStatus: Record<string, number>
  /** The VINs worth sending again: those answered 429 (but a monthly quota's) or 5xx. */
  retry: string[]
  /** Time taken, in milliseconds. */
  ms: number
}

/** The error of one VIN, as its single call would have answered. */
export interface BulkItemError {
  status: number
  error: string
  code?: string
  path?: string
  requestId?: string
}

/**
 * One VIN: what the single-VIN endpoint answers for it, plus `vin` and `statusCode`, the status that call would have
 * had. An error item carries `error`, and `retryAfter` (seconds) where that call would have sent Retry-After.
 */
export type BulkItem<T = Record<string, unknown>> = {
  vin: string
  statusCode: number
  retryAfter?: number
  error?: BulkItemError
} & Partial<T>

/** What `bulkDecode()` resolves with: one item per VIN, in the order sent. The call is a 200 whenever it ran. */
export interface BulkResponse<T = Record<string, unknown>> {
  bulk: BulkSummary
  results: BulkItem<T>[]
}

/** True when the VIN was answered with a 2xx (and so billed). */
export const isBulkItemOk = (item: BulkItem<unknown>): boolean => item.statusCode >= 200 && item.statusCode < 300
