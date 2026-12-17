import type { EndpointName } from './endpoints'

export interface EndpointInput {
  /** The CLI flag (kebab-cased) and the MCP input. */
  name: string
  in: 'path' | 'query' | 'body'
  required: boolean
  /** `boolean` only turns something on (a bare CLI flag); `true|false` also means something when false, so it takes a value. */
  type: 'string' | 'string[]' | 'number' | 'integer' | 'boolean' | 'true|false'
  description: string
  /** The API's parameter, where `name` is a shorthand for it. */
  apiParam?: string
}

const vin: EndpointInput = {
  name: 'vin',
  in: 'path',
  required: true,
  type: 'string',
  description: '17-character Vehicle Identification Number',
}

const query = (
  name: string,
  type: EndpointInput['type'],
  description: string,
  extra: { apiParam?: string; required?: boolean } = {},
): EndpointInput => ({ name, in: 'query', required: false, type, description, ...extra })

const ambiguity = query('ambiguity', 'boolean', 'true allows a best-guess style for a VIN that matches several')

/**
 * What each endpoint takes, read by the CLI flags, the local MCP tools and `auto explore`. A test holds the query inputs
 * to the generated types, so a parameter `pnpm generate` adds or drops has to be added or dropped here.
 */
// prettier-ignore
export const ENDPOINT_INPUTS: Record<EndpointName, EndpointInput[]> = {
  decode: [vin, ambiguity],
  photos: [vin],
  specs: [vin, ambiguity],
  build: [
    vin,
    query('includeStandard', 'boolean', 'true adds standardEquipment: what the vehicle ships with as standard. A much longer answer'),
    query('array', 'boolean', 'true answers options and colors as lists, each line with its manufacturer code where known'),
    query('ambiguity', 'boolean', 'true allows a best-guess trim for a VIN that matches several, when no record names one'),
  ],
  recalls: [
    vin,
    query('international', 'true|false', 'false leaves out recalls issued in the UK, the EU and Canada (default true)'),
    query('make', 'string', 'Make to use instead of the one decoded from the VIN'),
    query('model', 'string', 'Model to use instead of the one decoded from the VIN'),
    query('year', 'string', 'Model year to use instead of the one decoded from the VIN'),
  ],
  openRecalls: [
    vin,
    query('recalls', 'boolean', 'true adds a recalls list: every campaign for the make, model and year, remedied ones too'),
  ],
  payments: [
    vin,
    query('price', 'number', 'Vehicle sales price (default: the vehicle\'s estimated used retail value, else 25000)'),
    query('zip', 'string', '5-digit ZIP code for tax, fee and rate calculations (default: the ZIP code on the account, else 94020)'),
    query('downPayment', 'number', 'Down payment amount'),
    query('loanTerm', 'number', 'Loan term in months (default 72). Rates are quoted for 36, 48, 60, 72 and 84; for another term give interestRate'),
    query('interestRate', 'number', 'Annual interest rate in percent, e.g. 5.99, instead of the quoted rate'),
    query('creditScore', 'string', 'Credit score the rate is quoted for (default 750)'),
    query('docFee', 'number', 'Dealer documentation fee (default 200)'),
    query('tradeIn', 'number', 'Trade-in vehicle value'),
  ],
  apr: [
    vin,
    query('zip', 'string', '5-digit ZIP code (default: the ZIP code on the account, else 90210)'),
    query('creditScore', 'string', 'Credit score for rate calculation (default: 720)'),
    query('vehicleAge', 'number', 'Age of the vehicle in years (default: from its model year)'),
    query('vehicleMileage', 'number', 'Current vehicle mileage (default: 12,000 miles a year of age)'),
  ],
  tco: [
    vin,
    query('zip', 'string', '5-digit ZIP code for location-based calculations'),
    query('fromZip', 'string', '5-digit ZIP code for delivery/transport calculations'),
  ],
  plate: [
    { name: 'state', in: 'path', required: true, type: 'string', description: 'Two-letter state code, e.g. CA' },
    { name: 'plate', in: 'path', required: true, type: 'string', description: 'License plate number (2 to 8 letters and digits)' },
  ],
  taxes: [
    vin,
    query('price', 'number', 'Vehicle price (default 25000)'),
    query('zip', 'string', 'ZIP code for tax jurisdiction (default: the ZIP code on the account, else 94020)'),
    query('docFee', 'number', 'Documentation fee (default 200)'),
    query('taxDocFee', 'true|false', 'true always taxes the documentation fee, false never does (default: the state\'s law)'),
    query('tradeIn', 'number', 'Trade-in value to deduct (default 0)'),
    query('rate', 'number', 'Interest rate (default 9.99)'),
    query('downPayment', 'number', 'Down payment amount (default 0)'),
    query('months', 'integer', 'Loan term in months (default 72)'),
  ],
  listings: [
    { ...vin, required: false, description: '17-character VIN to look up one listing; omit to search' },
    query('make', 'string', 'Vehicle manufacturer. Commas for several', { apiParam: 'vehicle.make' }),
    query('model', 'string', 'Vehicle model. Commas for several', { apiParam: 'vehicle.model' }),
    query('year', 'string', 'Year or range, e.g. 2018-2020', { apiParam: 'vehicle.year' }),
    query('trim', 'string', 'Trim level. Commas for several', { apiParam: 'vehicle.trim' }),
    query('bodyStyle', 'string', 'Body class: SUV, Car, Truck, Minivan, Van or Chassis; for a sedan and the like use type or style. Commas for several', { apiParam: 'vehicle.bodyStyle' }),
    query('type', 'string', 'Vehicle category, e.g. Sedan, Crossover, Truck. Motorcycle, RV, Trailer, Heavy Truck, Equipment and Other are left out unless named. Commas for several', { apiParam: 'vehicle.type' }),
    query('style', 'string', 'Body style in detail, e.g. 4dr SUV, Crew Cab Pickup. Commas for several', { apiParam: 'vehicle.style' }),
    query('price', 'string', 'Price range, e.g. 10000-30000', { apiParam: 'retailListing.price' }),
    query('miles', 'string', 'Mileage range, e.g. 0-50000', { apiParam: 'retailListing.miles' }),
    query('used', 'true|false', 'true for used only, false for new only', { apiParam: 'retailListing.used' }),
    query('cpo', 'true|false', 'true for certified pre-owned only, false to leave them out', { apiParam: 'retailListing.cpo' }),
    query('state', 'string', 'State code, e.g. CA. Commas for several', { apiParam: 'retailListing.state' }),
    query('city', 'string', 'City the listing is in. Commas for several', { apiParam: 'retailListing.city' }),
    query('zip', 'string', '5-digit ZIP code to search around; see distance'),
    query('distance', 'integer', 'Miles around zip (default 50); needs zip'),
    query('dealerId', 'string', 'Dealer id, as dealers or retailListing.dealerId gives it. Commas for several'),
    query('dealerName', 'string', 'Dealer name, or part of it'),
    query('dealer', 'string', 'Dealer name, matched as the whole name; * stands for the rest. dealerName is simpler', { apiParam: 'retailListing.dealer' }),
    query('dealerDomain', 'string', 'Dealer website domain, e.g. austinsubaru.com. Commas for several'),
    query('dealerZip', 'string', 'ZIP code the dealer is in. Commas for several'),
    query('dealerRadius', 'integer', 'Miles around dealerZip; needs one dealerZip'),
    query('fuel', 'string', 'Gasoline, Hybrid, Electric, Plug-In Hybrid or Diesel. Commas for several', { apiParam: 'vehicle.fuel' }),
    query('engine', 'string', 'Engine, matched as the whole value: 2.0L does not match 2.0L 4Cyl Gasoline, 2.0L* does. Commas for several', { apiParam: 'vehicle.engine' }),
    query('cylinders', 'string', 'Number of cylinders, several or a range, e.g. 4 or 4,6 or 6-8', { apiParam: 'vehicle.cylinders' }),
    query('transmission', 'string', 'automatic or manual. Commas for several', { apiParam: 'vehicle.transmission' }),
    query('drivetrain', 'string', '4WD, AWD, FWD or RWD. Commas for several', { apiParam: 'vehicle.drivetrain' }),
    query('doors', 'integer', 'Number of doors, e.g. 2 or 4', { apiParam: 'vehicle.doors' }),
    query('seats', 'string', 'Number of seats, several or a range, e.g. 7 or 5,7 or 7-8', { apiParam: 'vehicle.seats' }),
    query('exteriorColor', 'string', 'Exterior color, matched as the whole name: white does not match Super White. Commas for several', { apiParam: 'vehicle.exteriorColor' }),
    query('interiorColor', 'string', 'Interior color, matched as the whole name: black does not match Black cloth. Commas for several', { apiParam: 'vehicle.interiorColor' }),
    query('series', 'string', 'Series, matched as the whole value; * stands for the rest, e.g. *hybrid*. Commas for several', { apiParam: 'vehicle.series' }),
    query('baseMsrp', 'string', 'Base MSRP range, e.g. 30000-45000', { apiParam: 'vehicle.baseMsrp' }),
    query('baseInvoice', 'string', 'Base invoice price range, e.g. 25000-40000', { apiParam: 'vehicle.baseInvoice' }),
    query('accidents', 'true|false', 'true for a reported accident, false for none. Either leaves out cars without a history', { apiParam: 'history.accidents' }),
    query('accidentCount', 'string', 'Number of reported accidents or a range, e.g. 0 or 1-', { apiParam: 'history.accidentCount' }),
    query('oneOwner', 'true|false', 'true for one owner, false for more. Either leaves out cars without a history', { apiParam: 'history.oneOwner' }),
    query('ownerCount', 'string', 'Number of owners or a range, e.g. 1-2', { apiParam: 'history.ownerCount' }),
    query('personalUse', 'boolean', 'true keeps only cars whose history reports personal use', { apiParam: 'history.personalUse' }),
    query('usageType', 'string', 'Use the history reports, e.g. Personal Use, Rental Use, Lease. Commas for several', { apiParam: 'history.usageType' }),
    query('vins', 'string', 'VINs to look up, separated by commas; a 404 when none is listed', { apiParam: 'vehicle.vin' }),
    query('squishVin', 'string', 'VIN positions 1-8 and 10-11, e.g. 4T1DAACKSU. Commas for several', { apiParam: 'vehicle.squishVin' }),
    query('createdAt', 'string', 'When the listing was created, UTC: a day, a month or a range, e.g. 2026-06-13-2026-06-15 or 2026-06-13-'),
    query('updatedAt', 'string', 'When the listing last changed, UTC; same form as createdAt'),
    query('photoCount', 'string', 'Number of photos or a range, e.g. 10-', { apiParam: 'retailListing.photoCount' }),
    query('includeUnpriced', 'boolean', 'true adds listings without a price'),
    query('includeNoVdp', 'boolean', 'true adds listings without a dealer page link'),
    query('includeNoPhotos', 'boolean', 'true adds listings without photos'),
    query('sort', 'string', 'Field and direction, e.g. price.asc, miles.asc, year.desc (default updatedAt.desc)'),
    query('page', 'integer', 'Page number (starting from 1)'),
    query('limit', 'integer', 'Results per page (1-500, default 100)'),
    query('cursor', 'string', 'Token from links.next in the raw answer, which the API gives from page 50 on; not with page'),
    query('includes', 'string', 'total, facets or both (total,facets): adds the number of matches, or counts per filter'),
    query('select', 'string', 'Only these fields, e.g. vehicle.vin,vehicle.year,retailListing.price'),
  ],
  dealers: [
    { name: 'id', in: 'path', required: false, type: 'string', description: 'Dealer id, e.g. d_0050e3915c8f3cdf, to read one dealer; omit to search' },
    query('name', 'string', 'Dealer name, or part of it'),
    query('domain', 'string', 'Dealer website domain, e.g. austinsubaru.com'),
    query('zip', 'string', 'US ZIP code'),
    query('radius', 'number', 'Miles around zip; needs zip'),
    query('state', 'string', 'Two-letter state code'),
    query('make', 'string', 'Dealers with at least one current listing of this make'),
    query('limit', 'integer', 'Results per page (default 50, up to 200)'),
    query('offset', 'integer', 'Results to skip'),
  ],
  incentives: [
    { ...vin, required: false, description: '17-character VIN; omit to search by make' },
    query('make', 'string', 'Make, e.g. Toyota; required without a VIN'),
    query('model', 'string', 'Model, e.g. RAV4; without it, every model of the make'),
    query('year', 'integer', 'Model year (default: last year, this year and next year)'),
    query('zip', 'string', 'ZIP code the offers apply in (default: the location of the request)'),
  ],
  valuations: [
    vin,
    query('mileage', 'integer', 'Odometer reading in whole miles (default: newest listing, else typical)'),
    query('condition', 'string', 'Excellent, Clean, Average or Rough (default Clean)'),
    query('zip', 'string', 'ZIP code to value the car in (default national)'),
    query('trim', 'string', 'Trim, to pick among the styles the VIN matches'),
    query('style', 'string', 'Style name or body, to pick among the styles the VIN matches'),
    ambiguity,
  ],
  bulkDecode: [
    { name: 'vins', in: 'body', required: true, type: 'string[]', description: 'The VINs to decode, up to 5,000: a list, or one string split on commas, spaces or new lines' },
    ambiguity,
  ],
  usage: [],
}
