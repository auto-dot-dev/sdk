import type { Command } from 'commander'
import { ENDPOINTS } from '../core/endpoints'
import { type CommandDef, makeCommand } from './factory'

// prettier-ignore
const commands: CommandDef[] = [
  // Simple VIN commands
  { name: 'decode',       description: 'Decode a VIN — returns make, model, year, trim, engine, drivetrain' },
  { name: 'photos',       description: 'Get vehicle photos by VIN' },
  { name: 'specs',        description: 'Get detailed vehicle specifications by VIN' },
  { name: 'build',        description: ENDPOINTS.build.description },
  { name: 'recalls',      description: 'Get safety recalls by VIN' },
  { name: 'open-recalls', description: 'Get open/unresolved recalls by VIN' },

  // VIN + extra query params
  { name: 'payments', description: 'Calculate monthly payments by VIN',
    extraOptions: [
      { flags: '--price <price>',        description: 'Vehicle sales price' },
      { flags: '--zip <zip>',            description: 'ZIP code for tax/fee calculations' },
      { flags: '--down-payment <amount>', description: 'Down payment amount' },
      { flags: '--loan-term <months>',   description: 'Loan term in months' },
      { flags: '--doc-fee <fee>',        description: 'Dealer documentation fee' },
      { flags: '--trade-in <value>',     description: 'Trade-in vehicle value' },
    ],
    queryParams: { price: 'price', zip: 'zip', downPayment: 'downPayment', loanTerm: 'loanTerm', docFee: 'docFee', tradeIn: 'tradeIn' },
  },

  { name: 'apr', description: 'Get interest rates by VIN and credit profile',
    extraOptions: [
      // The API takes these three from the VIN; the flags stay so that old scripts still run
      { flags: '--year <year>',             description: 'Ignored: taken from the VIN' },
      { flags: '--make <make>',             description: 'Ignored: taken from the VIN' },
      { flags: '--model <model>',           description: 'Ignored: taken from the VIN' },
      { flags: '--zip <zip>',               description: 'ZIP code' },
      { flags: '--credit-score <score>',    description: 'Credit score' },
      { flags: '--vehicle-age <years>',     description: 'Age of vehicle in years' },
      { flags: '--vehicle-mileage <miles>', description: 'Current vehicle mileage' },
    ],
    queryParams: { zip: 'zip', creditScore: 'creditScore', vehicleAge: 'vehicleAge', vehicleMileage: 'vehicleMileage' },
  },

  { name: 'tco', description: 'Calculate total cost of ownership by VIN',
    extraOptions: [
      { flags: '--zip <zip>',      description: 'ZIP code for location-based calculations' },
      { flags: '--from-zip <zip>', description: 'ZIP code for delivery/transport calculations' },
    ],
    queryParams: { zip: 'zip', fromZip: 'fromZip' },
  },

  { name: 'taxes', description: 'Estimate taxes and fees by VIN and ZIP code',
    extraOptions: [
      { flags: '--price <price>',        description: 'Vehicle price (default 25000)' },
      { flags: '--zip <zip>',            description: 'ZIP code for tax jurisdiction (default 94020)' },
      { flags: '--doc-fee <fee>',        description: 'Documentation fee (default 200)' },
      { flags: '--trade-in <value>',     description: 'Trade-in value (default 0)' },
      { flags: '--rate <rate>',          description: 'Interest rate (default 9.99)' },
      { flags: '--down-payment <amount>', description: 'Down payment amount (default 0)' },
      { flags: '--months <months>',      description: 'Loan term in months (default 72)' },
    ],
    queryParams: { price: 'price', zip: 'zip', docFee: 'docFee', tradeIn: 'tradeIn', rate: 'rate', downPayment: 'downPayment', months: 'months' },
  },

  // Multi-arg command
  { name: 'plate', description: 'Resolve a license plate to a VIN',
    args: [{ name: 'state', desc: 'Two-letter state abbreviation' }, { name: 'plate', desc: 'License plate number' }],
  },

  // Listings — optional VIN for single lookup, or search with filters
  { name: 'listings', description: 'Search vehicle listings or look up by VIN',
    args: [{ name: 'vin', desc: 'VIN (optional — omit to search)', optional: true }],
    extraOptions: [
      { flags: '--make <make>',         description: 'Vehicle make (maps to vehicle.make)' },
      { flags: '--model <model>',       description: 'Vehicle model (maps to vehicle.model)' },
      { flags: '--year <year>',         description: 'Model year or range, e.g. 2024 or 2020-2024' },
      { flags: '--trim <trim>',         description: 'Trim level' },
      { flags: '--body-style <style>',  description: 'Body style, e.g. sedan, coupe' },
      { flags: '--price <price>',       description: 'Price range, e.g. 10000-30000' },
      { flags: '--miles <miles>',       description: 'Mileage range, e.g. 0-50000' },
      { flags: '--state <state>',       description: 'State code, e.g. CA' },
      { flags: '--sort <sort>',         description: 'Sort (e.g. "price:asc", "year:desc")' },
      { flags: '--page <page>',         description: 'Page number' },
      { flags: '--limit <limit>',       description: 'Results per page (1-100)' },
    ],
    queryParams: {
      make: 'vehicle.make', model: 'vehicle.model', year: 'vehicle.year',
      trim: 'vehicle.trim', bodyStyle: 'vehicle.bodyStyle',
      price: 'retailListing.price', miles: 'retailListing.miles', state: 'retailListing.state',
      sort: 'sort', page: 'page', limit: 'limit',
    },
  },

  // Dealers — an id reads one dealer, filters search
  { name: 'dealers', description: 'Search dealers, or read one dealer by id',
    args: [{ name: 'id', desc: 'Dealer id, e.g. d_0050e3915c8f3cdf (optional — omit to search)', optional: true }],
    extraOptions: [
      { flags: '--name <name>',     description: 'Dealer name, or part of it' },
      { flags: '--domain <domain>', description: 'Dealer website domain, e.g. austinsubaru.com' },
      { flags: '--zip <zip>',       description: 'US ZIP code' },
      { flags: '--radius <miles>',  description: 'Miles around --zip (needs --zip)' },
      { flags: '--state <state>',   description: 'Two-letter state code' },
      { flags: '--make <make>',     description: 'Dealers with a current listing of this make' },
      { flags: '--limit <limit>',   description: 'Results per page (default 50, up to 200)' },
      { flags: '--offset <offset>', description: 'Results to skip' },
    ],
    queryParams: { name: 'name', domain: 'domain', zip: 'zip', radius: 'radius', state: 'state', make: 'make', limit: 'limit', offset: 'offset' },
  },

  // Incentives — by VIN, or by make and model
  { name: 'incentives', description: 'Get current manufacturer incentives by VIN, or by make and model',
    args: [{ name: 'vin', desc: 'VIN (optional — omit to search by --make)', optional: true }],
    extraOptions: [
      { flags: '--make <make>',   description: 'Make, e.g. Toyota (required without a VIN)' },
      { flags: '--model <model>', description: 'Model, e.g. RAV4' },
      { flags: '--year <year>',   description: 'Model year' },
      { flags: '--zip <zip>',     description: 'ZIP code the offers apply in' },
    ],
    queryParams: { make: 'make', model: 'model', year: 'year', zip: 'zip' },
  },

  { name: 'values', endpointKey: 'valuations', description: 'Get retail, private-party, trade-in and wholesale values by VIN',
    extraOptions: [
      { flags: '--mileage <miles>',       description: 'Odometer reading in whole miles' },
      { flags: '--condition <condition>', description: 'Excellent, Clean, Average or Rough (default Clean)' },
      { flags: '--zip <zip>',             description: 'ZIP code to value the car in (default national)' },
      { flags: '--trim <trim>',           description: 'Trim, to pick among the styles the VIN matches' },
      { flags: '--style <style>',         description: 'Style, to pick among the styles the VIN matches' },
      { flags: '--ambiguity',             description: 'Allow a best-guess style for a VIN that matches several' },
    ],
    queryParams: { mileage: 'mileage', condition: 'condition', zip: 'zip', trim: 'trim', style: 'style', ambiguity: 'ambiguity' },
  },

  // POST with a JSON body
  { name: 'bulk-decode', description: 'Decode many VINs in one call (up to 5,000)',
    args: [{ name: 'vins', desc: 'VINs, separated by spaces or commas', variadic: true }],
    bodyArg: 'vins',
    extraOptions: [
      { flags: '--ambiguity', description: 'Allow a best-guess style for a VIN that matches several' },
    ],
    queryParams: { ambiguity: 'ambiguity' },
  },

  // No-arg command
  { name: 'usage', description: 'Get account usage statistics', args: [] },
]

export function buildApiCommands(): Command[] {
  return commands.map(makeCommand)
}
