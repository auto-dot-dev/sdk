export const ENDPOINT_NAMES = [
  'decode',
  'photos',
  'listings',
  'specs',
  'build',
  'recalls',
  'payments',
  'apr',
  'tco',
  'openRecalls',
  'plate',
  'taxes',
  'dealers',
  'incentives',
  'valuations',
  'bulkDecode',
  'usage',
] as const

export type EndpointName = (typeof ENDPOINT_NAMES)[number]

export type Tier = 'starter' | 'growth' | 'scale' | 'auth'

export interface EndpointDefinition {
  name: string
  method: 'GET' | 'POST'
  path: string
  tier: Tier
  description: string
  vinRequired: boolean
  /** Query params the API turns on by their presence, whatever the value: sent only when on. */
  presenceParams?: string[]
  /** The answer's own key: kept even when it is the only one left once the metadata is stripped. */
  envelope?: string
}

export const ENDPOINTS: Record<EndpointName, EndpointDefinition> = {
  decode: {
    name: 'decode',
    method: 'GET',
    path: '/vin/{vin}',
    tier: 'starter',
    description: 'Decode a VIN — returns make, model, year, trim, engine, drivetrain',
    vinRequired: true,
  },
  photos: {
    name: 'photos',
    method: 'GET',
    path: '/photos/{vin}',
    tier: 'starter',
    description: 'Get vehicle photos by VIN',
    vinRequired: true,
  },
  listings: {
    name: 'listings',
    method: 'GET',
    path: '/listings',
    tier: 'starter',
    description:
      'Search vehicle listings with filters (make, model, year, price, mileage, ZIP code and distance, state, dealer, used or new, type, fuel, engine, color, history)',
    vinRequired: false,
  },
  specs: {
    name: 'specs',
    method: 'GET',
    path: '/specs/{vin}',
    tier: 'growth',
    description: 'Get detailed vehicle specifications by VIN',
    vinRequired: true,
  },
  build: {
    name: 'build',
    method: 'GET',
    path: '/build/{vin}',
    tier: 'growth',
    description:
      'Get OEM build and trim data by VIN. When no record builds the VIN, a 207 answers with vehicle, catalog (what the style ships with), reason, and build holding only what is certain for the VIN, or null. Either may list missing[] fields.',
    vinRequired: true,
    presenceParams: ['array'],
    envelope: 'build',
  },
  recalls: {
    name: 'recalls',
    method: 'GET',
    path: '/recalls/{vin}',
    tier: 'growth',
    description: 'Get safety recalls by VIN',
    vinRequired: true,
  },
  payments: {
    name: 'payments',
    method: 'GET',
    path: '/payments/{vin}',
    tier: 'growth',
    description: 'Calculate monthly payments with down payment, loan term, and credit score',
    vinRequired: true,
  },
  apr: {
    name: 'apr',
    method: 'GET',
    path: '/apr/{vin}',
    tier: 'growth',
    description: 'Get interest rates by VIN and credit profile',
    vinRequired: true,
  },
  tco: {
    name: 'tco',
    method: 'GET',
    path: '/tco/{vin}',
    tier: 'growth',
    description: 'Calculate total cost of ownership by VIN',
    vinRequired: true,
  },
  openRecalls: {
    name: 'openRecalls',
    method: 'GET',
    path: '/openrecalls/{vin}',
    tier: 'scale',
    description: 'Get open/unresolved recalls by VIN',
    vinRequired: true,
  },
  plate: {
    name: 'plate',
    method: 'GET',
    path: '/plate/{state}/{number}',
    tier: 'scale',
    description: 'Resolve a license plate to a VIN (state + plate number)',
    vinRequired: false,
  },
  taxes: {
    name: 'taxes',
    method: 'GET',
    path: '/taxes/{vin}',
    tier: 'scale',
    description: 'Estimate taxes and fees by VIN and ZIP code',
    vinRequired: true,
  },
  // One entry, two routes: GET /dealers (search) and, with an id, GET /dealers/{id}.
  dealers: {
    name: 'dealers',
    method: 'GET',
    path: '/dealers',
    tier: 'growth',
    description:
      'Search dealers by name, domain, zip (with optional radius in miles), state or make; at least one filter is required. With a dealer id (d_…), read that one dealer: contact details, location, and inventory, price and days-on-market statistics.',
    vinRequired: false,
  },
  // One entry, two routes: GET /incentives/{vin} and, without a VIN, GET /incentives?make=&model=.
  incentives: {
    name: 'incentives',
    method: 'GET',
    path: '/incentives',
    tier: 'scale',
    description:
      'Get current manufacturer incentives in a ZIP code: cash rebates, dealer cash, special APR financing and other offers, each with a type of apr, cash, dealerCash or other. By VIN, or by make (and optionally model and year). No current offer is a 404.',
    vinRequired: false,
  },
  valuations: {
    name: 'valuations',
    method: 'GET',
    path: '/values/{vin}',
    tier: 'growth',
    description:
      'Get current used-vehicle values for a VIN in USD: retail, privateParty, tradeIn and wholesale, at the mileage, condition (Excellent, Clean, Average or Rough; default Clean) and ZIP code the answer states. A VIN that matches several styles answers prices null and a styles list, each with its own values; trim, style or ambiguity=true picks one.',
    vinRequired: true,
  },
  bulkDecode: {
    name: 'bulkDecode',
    method: 'POST',
    path: '/vin/bulk',
    tier: 'scale',
    description:
      'Decode up to 5,000 VINs in one call. One item per VIN in the order sent, each with its own statusCode, plus a bulk summary (requested, answered, failed, byStatus, retry).',
    vinRequired: false,
  },
  usage: {
    name: 'usage',
    method: 'GET',
    path: '/usage',
    tier: 'auth',
    description: 'Get account usage statistics',
    vinRequired: false,
  },
}
