// Auto-generated from OpenAPI spec — do not edit manually
// Run: pnpm generate

// ── Response Types ──────────────────────────────────────────────────

export interface VehicleBasic {
  /** Vehicle Identification Number */
  vin: string
  /** Model year */
  year: number
  /** Vehicle manufacturer */
  make: string
  /** Vehicle model name */
  model: string
  /** Full manufacturer name */
  manufacturer?: string
}

export interface VehicleInfo {
  /** Vehicle Identification Number */
  vin?: string
  /** 10-character squish VIN (positions 1-8 + 10-11 of the full VIN). Drops the check digit at position 9 and the per-vehicle production sequence at positions 12-17. */
  squishVin?: string
  /** Model year */
  year?: number
  /** Vehicle manufacturer */
  make?: string
  /** Vehicle model name */
  model?: string
  /** Trim level designation */
  trim?: string
  /** Drivetrain configuration (4WD, AWD, FWD, RWD) */
  drivetrain?: string
  /** Engine description and fuel type */
  engine?: string
  /** Fuel type (Gasoline, Plug-In Hybrid, etc.) */
  fuel?: string
  /** Transmission type */
  transmission?: string
  /** Data accuracy confidence score (0.0 to 1.0) */
  confidence?: number
  /** Number of doors */
  doors?: number
  /** Seating capacity */
  seats?: number
  /** Exterior color name */
  exteriorColor?: string
  /** Interior color name */
  interiorColor?: string
  /** Body class, mostly `SUV`, `Car`, `Truck`, `Minivan`, `Van` or `Chassis`. The `vehicle.bodyStyle` filter matches it. */
  bodyStyle?: string
  /** Vehicle type, e.g. `Crossover`, `Truck`, `Sedan`, `Performance/Sports`, `Luxury`, `Hybrid`. The `vehicle.type` filter matches it. */
  type?: string
  /** Body style in detail, e.g. `4dr SUV`, `Crew Cab Pickup`, `Sedan` */
  style?: string
  /** Series: trim, body and powertrain in one line, e.g. `SE 4dr Sedan (2.5L 4cyl gas/electric hybrid CVT)` */
  series?: string
  /** Number of engine cylinders */
  cylinders?: number
  /** Base MSRP of the style, in dollars, before options */
  baseMsrp?: number
  /** Base invoice price of the style, in dollars, before options */
  baseInvoice?: number
  /** The transmission as the listing states it, when it says more than `transmission` (`8-Speed Automatic`), when `transmission` is the factory build's instead, or when it names no type (`10 Speed`) and `transmission` is left out */
  transmissionDetail?: string
  /** Where `transmission` comes from, when there is one: `listing` (the listing states it) or `build` (the factory build of this VIN) */
  transmissionSource?: string
}

export interface RetailListing {
  /** Vehicle detail page URL */
  vdp?: string
  /** Current asking price in USD */
  price?: number
  /** Vehicle mileage/odometer reading */
  miles?: number
  /** Whether this is a used vehicle listing */
  used?: boolean
  /** Certified Pre-Owned status */
  cpo?: boolean
  /** Vehicle history report link, when the listing has one */
  carfaxUrl?: string
  /** Dealership name */
  dealer?: string
  /** Stable dealer ID for the rooftop. Pass it to the `dealerId` query parameter to retrieve all listings for that dealer. */
  dealerId?: string
  /** Dealership city */
  city?: string
  /** Dealership state abbreviation */
  state?: string
  /** Dealership ZIP code */
  zip?: string
  /** Primary vehicle photo URL */
  primaryImage?: string
  /** Total number of photos available */
  photoCount?: number
}

export interface WholesaleListing {
  /** Auction identifier */
  auction?: string
  /** Vehicle mileage */
  miles?: number
  /** Wholesale buy now price */
  buyNowPrice?: number
  /** State where vehicle is located */
  state?: string
}

export interface VehicleListing {
  /** Unique identifier URL for the listing */
  '@id'?: string
  /** Vehicle Identification Number */
  vin?: string
  /** When the listing was created, in UTC: "YYYY-MM-DD HH:MM:SS", with no time zone suffix */
  createdAt?: string
  /** Geographic coordinates [longitude, latitude] */
  location?: number[]
  vehicle?: VehicleInfo
  retailListing?: RetailListing | null
  wholesaleListing?: WholesaleListing | null
  /** Vehicle history report links, when the listing has them. All fields nullable; absent when the listing has no associated history report. */
  history?: {
    /** Number of accidents on the recorded vehicle history. */
    accidentCount?: number
    /** True when any accident is recorded on the vehicle history. */
    accidents?: boolean
    /** Number of owners on the recorded vehicle history. */
    ownerCount?: number
    /** True when the vehicle has had only one previous owner. */
    oneOwner?: boolean
    /** Recorded use, e.g. "Personal Use", "Rental Use", "Lease", "Corporate Fleet", "Commercial Use". */
    usageType?: string
    /** True when the history reports personal use; absent otherwise. */
    personalUse?: boolean
  } | null
}

export interface ListingsResponse {
  data?: VehicleListing[]
}

export interface SingleListingResponse {
  data?: VehicleListing
}

/** One of the styles an ambiguous VIN matches */
export interface AmbiguousStyle {
  /** Style name */
  name: string
  /** The style's trim */
  trim?: string
  /** Estimated share of this style among current listings of the model and year (0-1); absent when there are none */
  confidence?: number
}

export interface VinDecodeResponse {
  /** Vehicle Identification Number */
  vin: string
  /** Whether the VIN is valid and properly formatted */
  vinValid: boolean
  /** World Manufacturer Identifier (first 3 characters) */
  wmi: string
  /** Country of manufacture */
  origin: string
  /** 10-character squish VIN (positions 1-8 + 10-11 of the full VIN). Drops the check digit at position 9 and the per-vehicle production sequence at positions 12-17. */
  squishVin: string
  /** The 9th character used for VIN validation */
  checkDigit: string
  /** Whether the VIN checksum is valid */
  checksum: boolean
  /** Vehicle type classification */
  type: string
  /** Every model year that fits the VIN */
  years?: number[]
  /** Model year */
  year?: number
  /** Whether more than one model year fits the VIN; see years */
  yearAmbiguous?: boolean
  /** Vehicle manufacturer */
  make: string
  /** Vehicle model name */
  model: string
  /** Trim level designation; null when the VIN matches several styles that differ in trim (see trims) */
  trim?: string | null
  /** Body style and configuration; null when the VIN matches more than one style (see styles) */
  style?: string | null
  /** Vehicle body class */
  body?: string
  /** Engine description */
  engine?: string
  /** Drivetrain configuration */
  drive?: string
  /** Transmission type */
  transmission?: string
  /** Number of passenger doors (a hatch or liftgate is not counted), as vehicle.doors in the Listings API. Absent when unknown. */
  doors?: number
  /** Fuel type, as vehicle.fuel in the Listings API. Absent when unknown. */
  fuel?: 'Gasoline' | 'Diesel' | 'Electric' | 'Hybrid' | 'Plug-in Hybrid' | 'Flex-fuel' | 'Hydrogen' | 'Natural Gas'
  vehicle: VehicleBasic
  /** Whether the VIN corresponds to multiple possible vehicle trims or styles. When true, style is null, trim is null unless it is settled, and trims and styles list the possibilities */
  ambiguous?: boolean
  /** Present only when the VIN matches more than one style: every trim among them, most likely first */
  trims?: string[]
  /** Present only when the VIN matches more than one style: each one, most likely first */
  styles?: AmbiguousStyle[]
}

/** The 207 Multi-Status partial answer: a VIN we hold no full record for, which decodes only in part, when a fact about the vehicle says why. Year, make and model would be a 200. Not an error, not billed, counts toward no quota. The decode fields of a 200 (make, model, wmi, squishVin, ...) are absent: branch on the status before reading them. */
export interface VinDecodePartialResponse {
  /** Vehicle Identification Number, upper-cased */
  vin: string
  /** Always true on a 207: the VIN is well formed and its check digit computes */
  vinValid: true
  /** What this VIN decodes to, never a guessed make or model */
  vehicle: {
    /** Vehicle Identification Number */
    vin: string
    /** Model year, when the VIN gives one; see `yearAmbiguous` */
    year?: number
    /** Make, only when the VIN decodes to one; absent when only the manufacturer is known */
    make?: string
    /** Model, only when the VIN decodes to one */
    model?: string
    /** The company that built the vehicle, as its VIN prefix (WMI) names it */
    manufacturer?: string
    /** Vehicle class as decoded (e.g., "Utility Trailers", "Motorcycle") */
    type?: string
  }
  /** Whether more than one model year fits the VIN. For a bus, trailer or incomplete vehicle the 7th character does not bind the 30-year cycle, so when both readings are valid `years` lists them and `year` is the newest */
  yearAmbiguous?: boolean
  /** Every model year that fits the VIN, present only when `yearAmbiguous` is true */
  years?: number[]
  /** Why the answer stops here. `class_not_covered`: a motorcycle, trailer, bus, low-speed, incomplete or off-road vehicle, or a truck of GVWR class 6 to 8. `market_not_covered`: a VIN built outside North America. `no_vin_record`: neither, and no record of the VIN names more */
  reason: 'class_not_covered' | 'market_not_covered' | 'no_vin_record'
  /** Always false on /vin: asking again will not change the answer */
  retryable: false
}

export interface VehiclePhotosResponse {
  data: {
    /** Array of retail photo URLs from dealer listings */
    retail: string[]
  }
}

export interface VehicleSpecsResponse {
  vehicle: VehicleBasic
  /** Whether the VIN matches more than one style. When true, trims and styles list the possibilities, and the answer is a 207 whose specs holds only the fields every one of them shares (reason `ambiguous_style`); with `ambiguity=true`, a 200 with the single most likely style. A VIN whose own listing or build record names the trim of exactly one of its styles is not ambiguous: a 200 with that style (`resolvedBy`) */
  ambiguous?: boolean
  /** Present only when the VIN matches more than one style and something on record for this VIN settled which: `listing_trim`, the VIN's own listing names the trim of exactly one of them; `vin_record`, a build record of this VIN does. The answer is a 200 with that style's specs */
  resolvedBy?: 'listing_trim' | 'vin_record'
  /** Present only when the VIN matches more than one style: every trim among them, most likely first */
  trims?: string[]
  /** Present only when the VIN matches more than one style: each one, most likely first */
  styles?: AmbiguousStyle[]
  /** The vehicle's specifications. When the VIN matches more than one style, a 207 holds only the fields every one of them shares (see the 207) */
  specs: {
    /** Complete trim and specification name */
    name?: string
    /** Total seating capacity */
    totalSeating?: number
    price?: {
      /** Manufacturer Suggested Retail Price */
      baseMsrp?: number
      /** Dealer invoice price */
      baseInvoice?: number
    }
    color?: {
      exterior?: {
        /** Color name */
        name?: string
        /** RGB color values */
        rgb?: string
      }[]
      interior?: {
        /** Interior color name */
        name?: string
        /** RGB color values */
        rgb?: string
      }[]
    }
    /** Detailed vehicle features organized by category */
    features?: Record<string, unknown>
    orderedFeatures?: {
      /** Feature category name */
      category?: string
      /** Parent category group */
      categoryGroup?: string
      /** Category-specific features */
      features?: Record<string, unknown>
    }[]
    /** Vehicle type classifications */
    typeCategories?: Record<
      string,
      {
        id?: number
        name?: string
      }
    >
    styleAttributes?: {
      /** Whether vehicle is electric */
      electric?: boolean
      /** Whether vehicle is plug-in electric */
      pluginElectric?: boolean
      /** Whether vehicle is classified as a truck */
      truck?: boolean
    }
  } | null
}

/** The 207 Multi-Status partial answer: a vehicle we can name with only some of the documented specs fields known, or a VIN that matches more than one style (`ambiguous`), whose specs holds only the fields every one of those styles shares. A full answer is a 200. Not an error, not billed, counts toward no quota. The fields named in `missing` are null: branch on the status, or check `missing`, before reading `specs`. */
export interface VehicleSpecsPartialResponse {
  vehicle: VehicleBasic
  /** Present and true when the VIN matches more than one style: `specs` holds the fields every one of them shares, each other field is null and in `missing`, and trims and styles list the possibilities. No style is picked */
  ambiguous?: boolean
  /** Present only when the VIN matches more than one style: every trim among them, most likely first */
  trims?: string[]
  /** Present only when the VIN matches more than one style: each one, most likely first */
  styles?: AmbiguousStyle[]
  /** Every documented top-level field is present: `name`, `price`, `totalSeating`, `color`, `typeCategories`, `styleAttributes`, `orderedFeatures` and `features`, each as on a 200 when the record on file has it, null otherwise (`name` also from the decode: below). For a VIN that matches more than one style, a field is as on a 200 when every style holds the same value in it, `name` included, and null otherwise */
  specs: {
    /** As on a 200 when a record on file names the vehicle. When none does, the year, make and model in `vehicle`, for a North American VIN or for one built elsewhere whose model our own decode gives (not one read by US VIN patterns); null otherwise, and for a class the catalogs do not cover. For a VIN that matches more than one style, the name they all share, else null */
    name: string | null
    price: Record<string, unknown> | null
    totalSeating: number | null
    color: Record<string, unknown> | null
    typeCategories: Record<string, unknown> | null
    styleAttributes: Record<string, unknown> | null
    orderedFeatures: unknown[] | null
    features: Record<string, unknown> | null
  }
  /** The documented `specs` fields that are null in this answer */
  missing: {
    /** A documented `specs` field that is null in this answer */
    field:
      | 'name'
      | 'price'
      | 'totalSeating'
      | 'color'
      | 'typeCategories'
      | 'styleAttributes'
      | 'orderedFeatures'
      | 'features'
    /** `no_vin_record`: no record on file has this field for this VIN (for a VIN that matches more than one style, its styles do not share one value for it) */
    reason: 'no_vin_record'
  }[]
  /** Why the specifications are partial. `class_not_covered`: a motorcycle, trailer, bus or other class the catalogs do not cover (an incomplete vehicle, a chassis cab, is covered). `market_not_covered`: a VIN built outside North America that is not decoded. `no_vin_record`: a covered vehicle with no full record on file (a 2026 Ford Mustang today, for one). `ambiguous_style`: the VIN matches more than one style (`ambiguous`), and the fields they do not share are null */
  reason: 'class_not_covered' | 'market_not_covered' | 'no_vin_record' | 'ambiguous_style'
  /** Always false on /specs: asking again will not change the answer */
  retryable: false
}

export interface VehicleRecallsResponse {
  /** Array of recall records for the specified vehicle */
  data: RecallRecord[]
  /** Number of records in `data` */
  totalRecalls: number
  /** Recalls issued outside the US for the vehicle's make and model; an empty array when the request has `international=false`. Each recall appears once per region, and the UK, Germany and Canada list only the recalls that can cover the vehicle's model year. Matched by make and model, not by VIN, so a listed recall may not apply to this vehicle. */
  internationalRecalls: InternationalRecallRecord[]
  /** Number of records in `internationalRecalls` (a recall issued in two regions counts once in each); 0 when the request has `international=false` */
  internationalRecallCount: number
}

/** The 207 Multi-Status partial answer: the overseas recalls, the US list unknown */
export interface VehicleRecallsPartialResponse {
  /** Always empty: the US recall lookup did not answer, so the US list is unknown */
  data: RecallRecord[]
  /** Always 0: the number of records in `data`, not of the US recalls there are */
  totalRecalls: number
  /** Recalls issued outside the US for the vehicle's make and model, as on a 200 */
  internationalRecalls: InternationalRecallRecord[]
  /** Number of records in `internationalRecalls` */
  internationalRecallCount: number
  /** Why the answer is partial */
  reason: 'us_recalls_unavailable'
  /** Whether the same call can give the US list later */
  retryable: true
}

/** A recall issued outside the US, in the fields every region shares */
export interface InternationalRecallRecord {
  /** Where the recall was issued: the UK, the Netherlands, France, the EU (product-safety alerts), Germany or Canada */
  region: 'UK' | 'NL' | 'FR' | 'EU' | 'DE' | 'CA'
  /** The recall's number in its region */
  recall_number: string
  /** When the recall was issued or published (YYYY-MM-DD) */
  launch_date: string | null
  /** The make as the region files it, e.g. under its importer */
  make: string
  /** The model as the region names it */
  model: string
  /** Further model detail, where the region gives it; otherwise the model again */
  model_info: string
  /** Short statement of the problem, or the system affected */
  concern: string
  /** Description of the defect */
  defect: string
  /** What the manufacturer will do, or how owners are notified */
  remedy: string
  /** Number of vehicles affected in the region, where it is given; otherwise empty */
  vehicle_numbers: string
}

export interface RecallRecord {
  /** Vehicle manufacturer name (e.g., "Porsche Cars North America, Inc.") */
  manufacturer: string
  /** Official NHTSA recall campaign number */
  nhtsaCampaignNumber: string
  /** Whether vehicle should not be driven until repaired */
  parkIt: boolean
  /** Whether vehicle should be parked outside due to fire risk */
  parkOutSide: boolean
  /** Whether recall can be resolved via software update */
  overTheAirUpdate: boolean
  /** Date NHTSA received the manufacturer's defect report for the campaign (YYYY-MM-DD). */
  reportReceivedDate: string
  /** Vehicle component affected by the recall */
  component: string
  /** Brief description of the recall issue */
  summary: string
  /** Potential consequences if issue is not addressed */
  consequence: string
  /** Detailed remediation steps and dealer instructions */
  remedy: string
  /** Additional notes and contact information */
  notes: string
  /** Model year of affected vehicle */
  modelYear: string
  /** Vehicle make (manufacturer) */
  make: string
  /** Vehicle model name */
  model: string
}

export interface TotalCostOwnershipResponse {
  vehicle: VehicleBasic
  /** ZIP code used for location-based calculations */
  zip: string
  tco: TcoAnalysis
}

export interface TcoAnalysis {
  total: TcoTotalCosts
  years: {
    '1': TcoYearlyCosts
    '2': TcoYearlyCosts
    '3': TcoYearlyCosts
    '4': TcoYearlyCosts
    '5': TcoYearlyCosts
  }
}

export interface TcoTotalCosts {
  /** Federal tax credits (EV incentives, etc.) */
  federalTaxCredit: number
  /** Total insurance costs over 5 years */
  insurance: number
  /** Total scheduled maintenance costs */
  maintenance: number
  /** Total expected repair costs */
  repairs: number
  /** Total taxes and registration fees */
  taxesAndFees: number
  /** Total loan interest payments */
  financeInterest: number
  /** Total vehicle depreciation */
  depreciation: number
  /** Total fuel costs */
  fuel: number
  /** Total cost of ownership */
  tcoPrice: number
  /** Average cost per mile over 5 years */
  averageCostPerMile: number
}

export interface TcoYearlyCosts {
  /** Annual insurance cost */
  insurance: number
  /** Annual maintenance cost */
  maintenance: number
  /** Annual repair cost */
  repairs: number
  /** Annual taxes and fees */
  taxesAndFees: number
  /** Annual finance interest */
  financeInterest: number
  /** Annual depreciation */
  depreciation: number
  /** Annual fuel cost */
  fuel: number
  /** Total annual cost */
  tcoPrice: number
  /** Average cost per mile for the year */
  averageCostPerMile: number
}

export interface VehiclePaymentsResponse {
  vehicle: VehicleBasic
  /** The deal the payments were calculated for, each value echoed as the request gave it */
  criteria: {
    /** Vehicle sales price, echoed as given */
    price: number | string
    /** ZIP code for calculations */
    zip: string
    /** The dealer documentation fee, echoed as given. Financed in the loan amount, taxed where the state's law taxes it, and never part of totalTaxesAndFees */
    docFee?: number | string
    /** Trade-in value, echoed as given */
    tradeIn?: number | string
  }
  paymentsData: PaymentsData
  apr?: {
    /** 36-month loan APR percentage */
    '36'?: number
    /** 48-month loan APR percentage */
    '48'?: number
    /** 60-month loan APR percentage */
    '60'?: number
    /** 72-month loan APR percentage */
    '72'?: number
    /** 84-month loan APR percentage */
    '84'?: number
  }
  /** The taxes and fees GET /taxes answers for the same price, ZIP, trade-in and docFee, so the two endpoints agree. Financed in paymentsData.loanAmount. The documentation fee is not in it: for the per-line sources, jurisdiction and effective date behind these figures, ask `GET /taxes/{vin}` with the same parameters */
  totalTaxesAndFees?: number
  taxes?: TaxesBreakdown
  fees?: FeesBreakdown
}

export interface PaymentsData {
  /** The amount financed: the price plus the documentation fee and totalTaxesAndFees, less the trade-in and down payment */
  loanAmount?: number
  /** Monthly loan payment before taxes */
  loanMonthlyPayment?: number
  /** Monthly payment on loanAmount, so with the taxes, fees and documentation fee financed */
  loanMonthlyPaymentWithTaxes?: number
  /** The taxes and fees GET /taxes answers for the same price, ZIP, trade-in and docFee. Financed in loanAmount. The documentation fee is not in it */
  totalTaxesAndFees?: number
  taxes?: TaxesBreakdown
  fees?: FeesBreakdown
  calculationCriteria?: {
    /** Loan term in months */
    numberOfMonths?: number
    /** Finance rate percentage */
    financeRate?: number
    /** Down payment amount */
    downPayment?: number
    /** Trade-in value */
    tradeIn?: number
    /** Amount owed on trade-in */
    tradeInOwedAmount?: number
    /** Vehicle sales price */
    salesPrice?: number
    /** Conditional incentive amount */
    conditionalIncentiveAmount?: number
    /** Primary incentive amount */
    primaryIncentiveAmount?: number
    /** Documentation fee */
    docFee?: number
    /** ZIP code for calculations */
    zipCode?: string
    /** Market value */
    marketValue?: number
    /** Whether concrete taxes and fees are included */
    withConcreteTaxesAndFees?: boolean
    /** Whether limits are applied */
    applyLimits?: boolean
    /** Manufacturer's Suggested Retail Price */
    msrp?: number
    /** Whether lower limit is applied */
    lowerLimit?: boolean
  }
}

export interface TaxesBreakdown {
  /** Combined sales tax amount: the one figure totalTaxesAndFees adds to combinedFees */
  combinedSalesTax?: number
  /** State sales tax amount */
  stateSalesTax?: number
  /** County-level sales tax amount, where the state has one */
  countySalesTax?: number
  /** City-level sales tax amount, where the state has one */
  citySalesTax?: number
  /** Special district sales tax amount, where the state has one */
  districtSalesTax?: number
  /** Gas guzzler tax amount */
  gasGuzzlerTax?: number
}

export interface FeesBreakdown {
  /** Title fee */
  titleFee?: number
  /** Registration fee */
  registrationFee?: number
  /** DMV fee */
  dmvFee?: number
  /** Combined fees amount */
  combinedFees?: number
  /** The dealer documentation fee, echoed as given. A dealer charge, not a government one: financed in the loan amount, and never in combinedFees or totalTaxesAndFees */
  docFee?: number
  /** Detailed DMV fees breakdown */
  dmvFees?: Record<string, number>
}

export interface InterestRatesResponse {
  vehicle: {
    /** Vehicle Identification Number */
    vin: string
    /** Model year */
    year: number
    /** Vehicle manufacturer */
    make: string
    /** Vehicle model name */
    model: string
  }
  /** ZIP code used for rate calculations */
  zip: string
  /** Credit score used for calculations */
  creditScore: string
  /** Age of the vehicle in years */
  vehicleAge?: number
  /** Current vehicle mileage */
  vehicleMileage?: string
  apr: {
    /** 36-month loan APR percentage */
    '36': number
    /** 48-month loan APR percentage */
    '48': number
    /** 60-month loan APR percentage */
    '60': number
    /** 72-month loan APR percentage */
    '72': number
    /** 84-month loan APR percentage */
    '84': number
  }
}

export interface OemBuildDataResponse {
  build: {
    /** Vehicle Identification Number */
    vin: string
    /** Model year; `0` when nothing on file for this VIN names one */
    year: number
    /** Vehicle manufacturer */
    make: string
    /** Vehicle model name */
    model: string
    /** Complete trim designation */
    trim?: string
    /** Vehicle series or sub-model */
    series?: string
    /** Body style designation (e.g., "4D Crossover") */
    style?: string
    /** Body type (e.g., "Pickup", "SUV") */
    bodyType?: string
    /** Drivetrain configuration (e.g., "RWD", "AWD") */
    drivetrain?: string
    /** Complete engine specification with displacement, configuration, and horsepower */
    engine?: string
    /** Transmission type and configuration */
    transmission?: string
    /** Data accuracy confidence score (0-1) */
    confidence?: number
    /** The interior color: its name mapped to a hex swatch, `''` when no swatch is known. With `?array`, a list of `{ name, colorCode, code }`. */
    interiorColor?: OemBuildColor | OemBuildColorLine[]
    /** The exterior color: its name mapped to a hex swatch, `''` when no swatch is known. With `?array`, a list of `{ name, colorCode, code }`. */
    exteriorColor?: OemBuildColor | OemBuildColorLine[]
    /** The manufacturer's code for the interior color, where the record of this VIN carries one */
    interiorColorCode?: string
    /** The manufacturer's code for the exterior color (paint code), where the record of this VIN carries one */
    exteriorColorCode?: string
    /** The equipment group or package code (e.g. `302A`), where the record of this VIN carries one */
    packageCode?: string
    /** The installed options, one line per key, each mapped to its description. A line is keyed by the manufacturer's option code where one is known, and by its name where none is (e.g. `"DETROIT 2 TRACKING": "DETROIT 2 TRACKING"`), so a key is not always a code. With `?array`, a list of `{ id, name }`, with no `id` on a line whose code is not known. `{}` or absent when the record lists no option; `missing` says when that is a gap. */
    options?: Record<string, string> | OemBuildOptionLine[]
    /** Only with `includeStandard=true` (or `1`): what the vehicle ships with as standard, each line with its `code` where one is known. null when nothing on file can say. Never adds a cost. */
    standardEquipment?: {
      /** How far to believe the list for this VIN. `vin_record`: equipment recorded for this VIN; can include what an option added. `exact_trim`: standard at the trim the VIN decodes to exactly. `style`: standard at the one style the VIN decodes to, with nothing on this VIN confirming the trim. */
      basis: string
      equipment: {
        /** What the line is. A code with no description on file is named by the code itself. */
        name: string
        /** Equipment category, where the record gives one */
        category?: string
        /** The manufacturer's code for the line, where one is known: for a Buick, Cadillac, Chevrolet or GMC, every RPO code on file for the vehicle that is not an ordered option, color or package code. */
        code?: string
      }[]
    } | null
    /** The trim's base MSRP in USD, where known */
    baseMsrp?: number
    /** Total MSRP value of factory options in USD */
    optionsMsrp?: number
    /** Whether the vehicle has a head-up display, detected from the factory equipment list (installed options and the record's standard equipment). Returned where an equipment list is held for this VIN; false means the feature is not in that list. Absent when no list is held: unknown, not false. */
    headUpDisplay?: boolean
    /** Whether the vehicle has rain-sensing wipers, detected from the factory equipment list (installed options and the record's standard equipment). Returned where an equipment list is held for this VIN; false means the feature is not in that list. Absent when no list is held: unknown, not false. */
    rainSensingWipers?: boolean
  }
  /** Present only when the build lacks `interiorColor`, `exteriorColor` or `options` (the key is absent or empty); `build` is unchanged. A base vehicle's empty `options` is the record's answer, not a gap, so only its colors are listed. A build with missing fields bills as a full build. */
  missing?: {
    /** The build key no record held */
    field: 'interiorColor' | 'exteriorColor' | 'options'
    /** `no_vin_record`: no record holds this field for this VIN. `not_yet_available`: the model year is ahead of the catalogs; ask again later in the model year. `source_unavailable` (`options` only): the manufacturer's own record did not answer this time; asking again can fill it. */
    reason: 'no_vin_record' | 'not_yet_available' | 'source_unavailable'
  }[]
}

/** A color's name mapped to its hex swatch, `''` when no swatch is known */
export type OemBuildColor = Record<string, string>

/** A color, with `?array` */
export interface OemBuildColorLine {
  /** Color name */
  name: string
  /** Hex swatch, absent when none is known */
  colorCode?: string
  /** The manufacturer's color code, where the record of this VIN carries one (as in `interiorColorCode` and `exteriorColorCode`) */
  code?: string
}

/** An installed option, with `?array` */
export interface OemBuildOptionLine {
  /** The manufacturer's option code; absent when none is known */
  id?: string
  /** Option description */
  name: string
}

/** A /build answer with no build: a 400, a 404 or the 503 when build data did not answer. `reason` and `retryable` sit top-level and inside `error` (none on `INVALID_VIN_FORMAT`). `build` is present only on a 404 for a VIN we decoded, and is then the object `{ error, vin }`, not a build, so read the status before `build`. */
export interface OemBuildMissResponse {
  /** Only on a 404 for a decoded VIN: not a build, but this object */
  build?: {
    /** Always `No build data available` */
    error: 'No build data available'
    /** The VIN asked */
    vin: string
  }
  /** Why there is no build, as `error.reason`. Absent on `INVALID_VIN_FORMAT`. */
  reason?:
    | 'not_yet_available'
    | 'no_build_record'
    | 'market_not_covered'
    | 'class_not_covered'
    | 'invalid_vin'
    | 'source_unavailable'
  /** Whether asking again later can change the answer: true for `not_yet_available` and `source_unavailable`. Absent on `INVALID_VIN_FORMAT`. */
  retryable?: boolean
  error: ErrorResponse
  /** Only on a 404 for a decoded VIN whose make /specs answers: where to read the VIN's specifications instead */
  discover?: {
    /** The VIN's /specs URL on the host asked: https://api.auto.dev/specs/{vin}, or https://specs.vin/{vin} on build.vin */
    specs: string
  }
}

/** The 207 Multi-Status partial answer: a car we can name but no record builds. `build` holds what is certain for the VIN and `missing` the rest, so one call gives what we know of it. Not an error, not billed, counts toward no quota. Most HTTP clients treat a 207 as ok, so branch on the status before reading the body: `build` is the vehicle's build record only on a 200; on a 207 it is the certain part of the build, or null; on a 404 it is the object `{ error, vin }`. */
export interface OemBuildPartialResponse {
  /** What this VIN decodes to. No options, no colors, never a fabricated build. */
  vehicle: {
    /** Vehicle Identification Number */
    vin: string
    /** Model year. Absent where it is not known: the maker writes no year in the VIN, and no record states one. */
    year?: number
    /** Vehicle manufacturer */
    make: string
    /** Vehicle model name */
    model: string
    /** The build's trim, when certain for this VIN (`build.trim`): it is on record for the VIN, or every style the VIN can be shares it. Absent otherwise. */
    trim?: string
    /** Body style, when known (e.g., "Suv 4D") */
    body?: string
    /** Base MSRP in USD, only when `catalog.styles` holds one style */
    msrp?: number
  }
  /** What is certain for this VIN, in a 200's keys and words, and nothing else: a value on record for the VIN, one every style the VIN can be shares, or the one a fact of the VIN admits (an Australian Ford's registered power fits one engine). What a style only offers stays in `catalog`. Every build field it does not hold is in `missing`. null when nothing beyond the car is certain. Not billed: a 207 is never the vehicle's build record. */
  build: {
    /** Vehicle Identification Number */
    vin: string
    /** Model year; `0` when nothing on file for this VIN names one */
    year?: number
    /** Vehicle manufacturer */
    make: string
    /** Vehicle model name */
    model: string
    /** Complete trim designation */
    trim?: string
    /** Body style designation (e.g., "4D Crossover") */
    style?: string
    /** Body type (e.g., "Pickup", "SUV") */
    bodyType?: string
    /** Drivetrain configuration (e.g., "RWD", "AWD") */
    drivetrain?: string
    /** Complete engine specification with displacement, configuration, and horsepower */
    engine?: string
    /** Transmission type and configuration */
    transmission?: string
    /** Only the manufacturer's codes certain for this VIN, keyed by code as a 200 keys its options, each mapped to its name (the catalog's for the same code), e.g. an Australian Ford's engine and gearbox: `{ "YN2S": "2.0L I4 twin-turbo diesel engine, 207 hp", "10R80": "10-speed shiftable automatic transmission" }`. With `?array`, a list of `{ id, name }`. Never the VIN's whole options list: `missing` names `options` with reason `partial`. */
    options?: Record<string, string> | OemBuildOptionLine[]
    /** Only with `includeStandard=true` (or `1`): as on a 200, what the vehicle ships with where what we hold for this VIN can say (a VIN record, or the one style the VIN decodes to); null when none can. Never adds a cost. */
    standardEquipment?: {
      /** How far to believe the list for this VIN. `vin_record`: equipment recorded for this VIN; can include what an option added. `exact_trim`: standard at the trim the VIN decodes to exactly. `style`: standard at the one style the VIN decodes to, with nothing on this VIN confirming the trim. */
      basis: string
      equipment: {
        /** What the line is. A code with no description on file is named by the code itself. */
        name: string
        /** Equipment category, where the record gives one */
        category?: string
        /** The manufacturer's code for the line, where one is known: for a Buick, Cadillac, Chevrolet or GMC, every RPO code on file for the vehicle that is not an ordered option, color or package code. */
        code?: string
      }[]
    } | null
  } | null
  /** Only beside a `build`: every build field it does not hold, each with why. `options` is always listed: no 207 holds the VIN's options list. When `build.options` holds the codes certain for the VIN, its reason is `partial`. `year` is listed where it is not known. */
  missing?: {
    /** The build key this VIN has no certain value for */
    field:
      | 'year'
      | 'trim'
      | 'style'
      | 'bodyType'
      | 'drivetrain'
      | 'engine'
      | 'transmission'
      | 'interiorColor'
      | 'exteriorColor'
      | 'options'
    /** `no_vin_record`: no record holds it for this VIN, and the styles it can be differ on it (a drive left between 4WD and 2WD) or none is on record. `not_yet_available`: the model year is ahead of the catalogs (the 207's own reason); ask again later in the model year. `partial` (`options` only): `build.options` holds the codes certain for this VIN, and no record lists the rest. */
    reason: 'no_vin_record' | 'not_yet_available' | 'partial'
  }[]
  /** What the matched style ships with. The style's, not this VIN's. Null when no style is known for the VIN, or when the reason is `market_not_covered` or `class_not_covered`. */
  catalog: {
    /** Always false: the catalog describes the style, not what was installed on this VIN */
    vinSpecific: false
    /** The styles the VIN matches, most likely first. One entry when the VIN pins one style; several when it matches a ladder. For a European VIN, every style its neighbours are (vehicles of its VIN pattern built close to it, or sharing its first 10 characters). */
    styles: {
      /** Style name */
      name: string
      /** Trim name */
      trim?: string
      /** Estimate from current listings that this is the VIN's style; absent when there are none. For a European VIN, the share of its neighbours that are this style (its count over theirs plus one). */
      confidence?: number
      /** Base MSRP in USD */
      msrp?: number
    }[]
    /** Feature names the style lists as standard. For a European VIN, only what every neighbour shares (the engine; the gearbox when every one states the same). */
    standardEquipment: string[]
    /** Options and packages the style offers. `code` is the manufacturer's option code when it is known, else null; `name` is always set. Key on `name`. `[]` when the catalog lists none, as for a European VIN. For an Australian Ford, the engines and gearboxes the style allows, each with Ford's code. */
    availableOptions: {
      /** Manufacturer option code when known; null otherwise */
      code: string | null
      /** Option or package name */
      name: string
    }[]
    /** Exterior colors the style offers. `colorCode` is a hex value, absent when unknown. `[]` when the catalog lists none, as for a European or Australian VIN. */
    exteriorColors: {
      name: string
      colorCode?: string
    }[]
    /** Interior colors the style offers, in the same shape; `[]` when the catalog lists none */
    interiorColors: {
      name: string
      colorCode?: string
    }[]
  } | null
  /** Why there is no build for this VIN. `not_yet_available`: model year ahead of the catalogs, or the maker says the build of a current or next model year VIN is not released yet. `no_build_record`: no record builds this VIN. `market_not_covered`: non-North-American VIN. `class_not_covered`: motorcycle, trailer or heavy truck. The same codes ride a 404 when the year, make and model do not decode, and a caller below the Growth plan gets `market_not_covered` as a 404 only when the decode does not name the car (see the 404). */
  reason: 'not_yet_available' | 'no_build_record' | 'market_not_covered' | 'class_not_covered'
  /** Whether asking again later can change the answer; on a 207, true only for `not_yet_available` */
  retryable: boolean
}

export interface OpenRecallsResponse {
  /** Decoded vehicle the recalls pertain to */
  vehicle: {
    year?: number
    make?: string
    model?: string
    vin?: string
  }
  /** Human-readable summary of the open NHTSA recall count, e.g. "2 Open Recalls" or "No Open Recalls". Counts entries in `data` only — manufacturer campaigns are not included in this total. */
  status: string
  /** Number of open NHTSA safety recalls for this VIN. Always equals `data.length`. Manufacturer voluntary campaigns are NOT counted here (see `manufacturerCampaigns`). */
  openRecalls: number
  /** Total recall campaigns on record for the vehicle's make/model/year, including campaigns already remedied for this specific VIN. Provided for context; use `openRecalls` for the count that still needs action. Present when the make/model/year catalog is available. */
  totalRecalls: number
  /** Open NHTSA safety recalls for this VIN — the recalls open with NHTSA for the vehicle. Each record can carry the 9-character `nhtsaCampaignNumber` and the campaign fields (`component`, `consequence`, `remedy`, `parkIt`, `parkOutSide`, etc.), and the manufacturer notice fields when the manufacturer gives them. This is the complete open-recall list for the VIN. */
  data: OpenRecallRecord[]
  /** Open manufacturer voluntary campaigns — customer-satisfaction programs, warranty extensions, and other OEM actions the manufacturer reports but has NOT filed with NHTSA as safety recalls. Included so nothing the OEM flags is hidden, but deliberately kept out of `data` and never counted in `openRecalls`, because they are not open safety recalls. Present only when the VIN has such campaigns. These carry no NHTSA campaign number and lack the NHTSA-catalog-only fields (`component`, `parkIt`, `parkOutSide`). */
  manufacturerCampaigns?: ManufacturerCampaignRecord[]
  /** Number of entries in `manufacturerCampaigns`. Present only when there is at least one. */
  manufacturerCampaignCount?: number
  /** Full make/model/year recall catalog (open + closed), one record per campaign, plus any of the VIN's open recalls whose campaign the catalog does not list. Catalog records use the field names of the records in data but carry only what the catalog supplies (no mfrCampaignNumber, remedyAvailable, mfrNotes or isSafetyRecall); an open recall added from data appears as it does there. Present only when the request includes ?recalls=true; when no catalog is available it holds only the VIN's open recalls, and is an empty array if there are none. */
  recalls?: OpenRecallRecord[]
  /** ISO 8601 timestamp of when the returned recall data was last refreshed. Recall data refreshes on a daily cycle, so this is how you tell how current the answer is. `null` when the answer carries no refresh time. */
  retrievedAt: string | null
  /** Present only for a make without a published per-VIN recall status (49 CFR 573.15 requires it only of manufacturers selling 25,000 or more light vehicles a year). `manufacturer`: the open recalls for this VIN are the manufacturer's own. Its open items are counted in `data`, carrying an `nhtsaCampaignNumber` where one matches. */
  source?: 'manufacturer'
}

/** A single recall record. Only the identifier is always present. A record can carry the manufacturer's notice fields (recallDescription, defectSummary, correctiveAction, mfrNotes, status, pdf, source) and the campaign fields (manufacturer, component, consequence, remedy, parkIt, remedyAvailable, …); which of them are set varies by recall. */
export interface OpenRecallRecord {
  /** Vehicle manufacturer who issued the recall */
  manufacturer?: string
  /** Unique NHTSA recall campaign identifier, zero-padded to 9 characters (e.g. "25V239000"). */
  nhtsaCampaignNumber: string
  /** Manufacturer's own internal recall identifier (e.g. Toyota's "25TB08"). Many OEMs index their dealer-facing remedy instructions by this number rather than the NHTSA campaign number. Present when the manufacturer supplied it. */
  mfrCampaignNumber?: string
  /** Whether the dealer can perform the remedy now: false when the manufacturer is still preparing the fix or parts have not reached dealers, true when the remedy is in market. Present when known. */
  remedyAvailable?: boolean
  /** Critical safety flag - vehicle should not be driven until repaired */
  parkIt?: boolean
  /** Critical safety flag - vehicle should be parked away from structures */
  parkOutSide?: boolean
  /** Whether recall can be resolved via software update without dealer visit */
  overTheAirUpdate?: boolean
  /** The recall's date (YYYY-MM-DD): the manufacturer's recall date for this VIN where the VIN's own record has one, else the date NHTSA received the defect report. campaignReportReceivedDate is always the latter. */
  reportReceivedDate?: string
  /** Vehicle component or system affected by the recall */
  component?: string
  /** Description of the recall: the VIN's own record where there is one, else the campaign's text (campaignSummary). */
  summary?: string
  /** The safety risk: the VIN's own record where there is one, else the campaign's text (campaignConsequence). */
  consequence?: string
  /** The remedy: the VIN's own record where there is one (it can be newer than the campaign's, e.g. an interim remedy the dealer can perform today), else the campaign's text (campaignRemedy). */
  remedy?: string
  /** Additional notes and contact information for vehicle owners, or null when the record has none */
  notes?: string | null
  /** Manufacturer notes, when the record has them */
  mfrNotes?: string
  /** The campaign-level description of the recall, the same for every vehicle in the campaign. */
  campaignSummary?: string
  /** The campaign-level safety-risk text. */
  campaignConsequence?: string
  /** The campaign-level remedy text. */
  campaignRemedy?: string
  /** Date NHTSA received the manufacturer's defect report for the campaign (YYYY-MM-DD). */
  campaignReportReceivedDate?: string
  /** Whether the record is a safety recall. A brand-new recall the manufacturer reports before NHTSA assigns a campaign number counts toward openRecalls when this is true. */
  isSafetyRecall?: boolean
  /** NHTSA action number for the recall, where NHTSA has assigned one */
  nhtsaActionNumber?: string
  /** Vehicle model year */
  modelYear?: string
  /** Vehicle make (manufacturer) */
  make?: string
  /** Vehicle model name */
  model?: string
}

/** An open manufacturer voluntary campaign (warranty extension, customer-satisfaction program, or other OEM action) that is not a NHTSA safety recall. Appears only inside `manufacturerCampaigns`, never in `data`, and is never counted in `openRecalls`. Because these are not safety recalls they have no `nhtsaCampaignNumber` and none of the catalog-only fields (`component`, `parkIt`, `parkOutSide`, `overTheAirUpdate`). All fields are optional and reflect whatever the manufacturer supplied. */
export interface ManufacturerCampaignRecord {
  /** Manufacturer's own identifier for the campaign (e.g. "R21B3", "PM674"). Use it when referencing the campaign with the dealer or OEM. */
  mfrCampaignNumber?: string
  /** Manufacturer's description of the campaign and the vehicles it affects. */
  summary?: string
  /** What the manufacturer says can happen if the campaign is not addressed. Often absent for non-safety campaigns. */
  consequence?: string
  /** Manufacturer's instructions for resolving the campaign. */
  remedy?: string
  /** Whether the dealer can perform the remedy now. */
  remedyAvailable?: boolean
  /** Date the manufacturer opened the campaign. */
  reportReceivedDate?: string
  /** Any additional notes the manufacturer provided. */
  mfrNotes?: string
}

export interface PlateToVinResponse {
  /** Complete 17-character Vehicle Identification Number */
  vin: string
  /** Model year, as the VIN decodes */
  year: number
  /** Vehicle manufacturer, as the VIN decodes */
  make: string
  /** Model name, as the VIN decodes (the name /vin gives). Null in the rare answer whose VIN does not decode and whose plate record named only a body style. */
  model: string | null
  /** Trim level */
  trim?: string
  /** Drivetrain, e.g. FWD, RWD, AWD, 4WD */
  drivetrain?: string
  /** Engine specification */
  engine?: string
  /** Transmission type */
  transmission?: string
  /** Fuel type, when the engine names one (e.g. Gasoline, Diesel, Hybrid, Electric) */
  fuel?: string
  /** Only for a Florida plate with the letter O: Florida issues no O, so it is looked up as a 0, and this is the plate that was looked up */
  normalizedPlate?: string
}

export interface TaxesFeesResponse {
  vehicle: {
    /** Vehicle Identification Number */
    vin: string
    /** Model year */
    year: number
    /** Vehicle manufacturer */
    make: string
    /** Vehicle model name */
    model: string
  }
  /** The deal the quote was made for, each value echoed as the request gave it */
  criteria?: {
    /** Vehicle sale price used for calculations, echoed as given */
    price?: number | string
    /** ZIP code for tax jurisdiction lookup */
    zip?: string
    /** The dealer documentation fee, echoed as given. It is taxed where the state's law taxes it (see taxDocFee), and is never part of totalTaxesAndFees */
    docFee?: number | string
    /** Trade-in value deducted from taxable amount, echoed as given */
    tradeIn?: number | string
    /** Whether the documentation fee was taxed (the state law, unless the request set taxDocFee) */
    taxDocFee?: boolean
  }
  /** The sales taxes and government fees owed on the deal: combinedSalesTax + combinedFees. The dealer documentation fee is not in it. Out-the-door cost = price + docFee + totalTaxesAndFees - tradeIn */
  totalTaxesAndFees: number
  /** The taxing jurisdiction the ZIP code resolved to. Present on an itemized answer (see lines) */
  jurisdiction?: {
    zip?: string
    state?: string
    county?: string
    /** The incorporated city or town, when the ZIP code is inside one */
    city?: string
    /** The ZIP code spans more than one tax jurisdiction */
    ambiguous?: boolean
  }
  /** Every tax and fee that makes up the totals, each with its basis, its rate and the official source its amount comes from, so a quote says where each figure came from. Not every answer is itemized: branch on whether `lines` is present, and fall back to `taxes` and `fees`, which every answer has */
  lines?: {
    /** Which total the line is part of: the first four are taxes, the rest fees */
    component?: 'state' | 'county' | 'city' | 'district' | 'title' | 'registration' | 'dmv' | 'gasGuzzler'
    /** The name the taxing authority gives this tax or fee */
    name?: string
    /** The amount owed on this line, in dollars */
    amount?: number
    /** The amount the rate was applied to, where the line is rated: the taxable price, or the part of it this line taxes (a capped surtax, for instance). Absent on a flat fee */
    basis?: number
    /** As a fraction: 0.1025 is 10.25% */
    rate?: number
    /** The official source the amount comes from, as a stable identifier: the statute, the authority's published rate file or its fee schedule (`fl-fs-212.05` is Fla. Stat. 212.05, `fl-dr-15dss` the Department of Revenue's discretionary surtax table, `fl-hsmv-83140` the HSMV fee schedule). An answer is self-describing: every figure names where it came from */
    source?: string
  }[]
  /** What the quote assumed or left out — a ZIP code that spans two counties and which one was used, a state where the tax follows the dealer's location and the buyer's ZIP code stands in for it, a fee an official source has ended. Absent when there are none */
  warnings?: string[]
  /** The date whose rate and fee schedule was applied. A rate change published ahead of time applies from the date it takes effect, not before. Present on an itemized answer (see lines) */
  effectiveDate?: string
  taxes?: {
    /** State-level sales tax amount */
    stateSalesTax?: number
    /** County-level sales tax amount */
    countySalesTax?: number
    /** City-level sales tax amount */
    citySalesTax?: number
    /** Special district sales tax amount */
    districtSalesTax?: number
    /** Total of all sales taxes */
    combinedSalesTax?: number
    /** Federal gas guzzler tax (if applicable) */
    gasGuzzlerTax?: number
  }
  fees?: {
    /** Vehicle title processing fee */
    titleFee?: number
    /** Vehicle registration fee */
    registrationFee?: number
    /** Standard DMV processing fee */
    dmvFee?: number
    /** The dealer documentation fee, echoed as given. A dealer charge, not a government one: it is not in combinedFees or totalTaxesAndFees */
    docFee?: number
    /** Total of all government fees */
    combinedFees?: number
    /** Detailed breakdown of DMV-specific fees */
    dmvFees?: Record<string, number>
  }
}

export interface ErrorResponse {
  /** HTTP status code */
  status: number
  /** Error message */
  error: string
  /** Error code */
  code: string
  /** API path that generated the error */
  path: string
  /** Unique request identifier */
  requestId: string
  /** Where to ask instead, when there is a better place (e.g. a VIN sent where a code is expected) */
  suggestion?: string
  /** On a /build miss: why there is no build for this VIN (also top-level on the body). The same codes ride a 207 partial answer when the car decodes. `source_unavailable` rides the 503 when build data did not answer. On a /vin 404 (VIN_NOT_FOUND): `no_vin_record`, no record of the VIN names it. */
  reason?:
    | 'not_yet_available'
    | 'no_build_record'
    | 'market_not_covered'
    | 'class_not_covered'
    | 'invalid_vin'
    | 'source_unavailable'
    | 'no_vin_record'
  /** On a /build miss: whether asking again later can change the answer; true only for `not_yet_available` and `source_unavailable`. On a /vin 404: false. */
  retryable?: boolean
  /** On a /build VIN_NOT_IN_COVERAGE miss: the market the VIN belongs to */
  detectedMarket?: {
    country?: string
    region?: string
  }
  /** On a /build VIN_NOT_IN_COVERAGE miss: the vehicle class outside coverage */
  detectedClass?: {
    vehicleType?: string
    /** On a heavy truck: its gross vehicle weight rating class */
    gvwr?: string
  }
}

/** A 401: `error` is an object here, not a string */
export interface UnauthorizedResponse {
  /** HTTP status code */
  status: 401
  error: {
    /** `API_KEY_REQUIRED`: no API key was sent. `API_KEY_NOT_RECOGNISED`: the key sent is not known (it may have been regenerated or revoked). */
    code: 'API_KEY_REQUIRED' | 'API_KEY_NOT_RECOGNISED'
    /** What to do */
    message: string
  }
}

/** A request refused before it was looked up: a 402, a 429, or a 503 when the key or plan could not be checked */
export interface RefusalResponse {
  /** HTTP status code */
  status: number
  /** Error message */
  error: string
  /** Error code */
  code: string
  /** What happened and what to do */
  message?: string
  /** API path that generated the error */
  path?: string
  /** Unique request identifier */
  requestId?: string
  /** `FEATURE_NOT_AVAILABLE`: the plan the caller is on */
  currentPlan?: string
  /** `FEATURE_NOT_AVAILABLE`: the plan this operation needs */
  requiredPlan?: string
  /** `FEATURE_NOT_AVAILABLE`: where to change plan */
  upgradeUrl?: string
  /** Where to change plan */
  upgradeLink?: string
  /** `FEATURE_NOT_AVAILABLE`: the pricing page */
  docsUrl?: string
  /** The paid plans: price, rate limit and the endpoints each adds */
  plans?: Record<
    string,
    {
      price?: string
      rateLimit?: string
      features?: string
    }
  >
  /** `ACCOUNT_PAST_DUE`: the invoice to pay */
  link?: string
  /** `TRIAL_CAP_EXCEEDED`: the invoice to pay, when there is one */
  invoiceUrl?: string
  /** `RATE_LIMIT_EXCEEDED`: which limit. `burst`: the plan's requests per 10 seconds. `quota`: the 1,000 calls a month of a key on the free allowance. */
  limitType?: 'burst' | 'quota'
}

/** An error answer. The `error` object says what went wrong; the `api`, `user` and `examples` blocks every answer carries are omitted here. */
export interface ErrorEnvelope {
  error: ErrorResponse
  /** On a malformed VIN, or one that does not decode: the VIN as sent */
  vin?: string
  /** On a malformed VIN: false */
  vinValid?: boolean
  /** On a VIN that does not decode or has no build: as `error.reason` */
  reason?: string
  /** With `reason`: as `error.retryable` */
  retryable?: boolean
}

export interface PriceResponse {
  vehicle: {
    /** Vehicle Identification Number */
    vin: string
    /** Model year */
    year: number
    /** Vehicle manufacturer */
    make: string
    /** Vehicle model name */
    model: string
    /** The trim priced, when one style is (the VIN's only one, or the one trim and style chose); absent when the VIN matches several (see styles) */
    trim?: string
    /** The style priced, its trim and body; present with trim */
    style?: string
  }
  /** Present (true) when the VIN decodes to more than one style. When several are priced, prices is null and styles lists each; when one is (the only one on file, or the one trim and style chose), prices holds its values */
  ambiguous?: boolean
  /** Present (true) when more than one model year fits the VIN; see years */
  yearAmbiguous?: boolean
  /** Every model year that fits the VIN; present when ambiguous or yearAmbiguous */
  years?: number[]
  /** Current values in USD. Null when the VIN matches several styles (each is listed in styles with its own values), unless ambiguity=true, which gives the most likely style's values here. */
  prices: PriceValues | null
  /** The miles the values are at: the mileage sent, else the miles on the newest listing we hold for the VIN, else the typical mileage for its year, make and model. Absent only when no typical mileage is on file for the vehicle (mileageSource is then typical). */
  mileage?: number
  /** Where mileage came from: request (the mileage sent), listing (the newest listing we hold for the VIN), or typical (the typical mileage for the year, make and model). */
  mileageSource: 'request' | 'listing' | 'typical'
  /** The condition the values are at, best first: Excellent, Clean, Average or Rough: the condition sent, else Clean. Null when the values are our own estimate, which is not by condition. */
  condition: 'Excellent' | 'Clean' | 'Average' | 'Rough' | null
  /** The ZIP code the values are for. Null when none was sent (national values), or when the values are our own estimate, which is not by region. */
  zip: string | null
  /** Present only when the VIN matches more than one style: every trim among them, most likely first */
  trims?: string[]
  /** Present only when the VIN matches more than one style: each one with its own values, most likely first */
  styles?: PriceStyle[]
}

/** Values in USD, to the nearest $5, at the mileage, condition and ZIP code stated beside them (mileage, condition, zip). A value that is not known is absent, never 0. */
export interface PriceValues {
  /** What a dealer asks for the car */
  retail?: number
  /** What a private seller gets for the car */
  privateParty?: number
  /** What a dealer pays for the car in trade */
  tradeIn?: number
  /** What the car brings at a dealer auction */
  wholesale?: number
}

/** One of the styles an ambiguous VIN matches, with its values */
export interface PriceStyle {
  /** Style name (trim and body); send it as style to price this style alone */
  name: string
  /** The style's trim */
  trim?: string
  /** Estimated share of this style among current listings of the model and year (0-1); absent when there are none */
  confidence?: number
  prices: PriceValues
}

export interface IncentivesResponse {
  /** The decoded vehicle; present when a VIN was asked for */
  vehicle?: VehicleBasic
  /** The ZIP code the offers apply in */
  zip: string
  /** Current offers; never empty */
  data: Incentive[]
}

/** One manufacturer offer. Fields an offer does not have are absent. */
export interface Incentive {
  /** Model year the offer is for; on a make or make and model request */
  year?: string
  /** Make the offer is for; on a make or make and model request */
  make?: string
  /** Model the offer is for; on a make or make and model request */
  model?: string
  /** The offer's name */
  title?: string
  /** A special APR, cash for the buyer, cash paid to the dealer, or any other offer */
  type?: 'apr' | 'cash' | 'dealerCash' | 'other'
  /** Cash amount of a rebate, in USD */
  totalCash?: number
  /** Present when the cash is paid to the dealer rather than the buyer */
  cashDescription?: string
  /** Special APR, in percent */
  apr?: number
  /** Term of a financing or lease offer, in months */
  term?: number
  /** The credit tier a special APR is offered to */
  creditTier?: string
  /** Lowest credit score of the tier */
  creditScoreMin?: number
  /** Highest credit score of the tier */
  creditScoreMax?: number
  /** Whether the offer applies to financing */
  financing?: boolean
  /** Whether the offer applies to leasing */
  leasing?: boolean
  /** The inventory the offer applies to, e.g. new */
  condition?: string
  /** The offer's terms */
  description?: string
  /** The offer's restrictions */
  disclaimer?: string
  /** When the offer starts */
  startDate?: string
  /** When the offer ends */
  endDate?: string
}

export interface DealerSearchResponse {
  data: DealerSearchResult[]
  /** Number of dealers that match, each counted once, as the pages answer them */
  total: number
  /** Results per page */
  limit: number
  /** Results skipped */
  offset: number
}

/** One dealer. A field with nothing on file is null. */
export interface DealerSearchResult {
  /** Dealer id: d_ and 16 hex digits. /dealers/{id} reads a dealer that has a listings link */
  id: string
  /** Dealer name */
  name?: string | null
  /** Phone number, E.164 */
  phone?: string | null
  /** Website domain */
  website?: string | null
  /** The same as website; kept for earlier callers */
  domain?: string | null
  street?: string | null
  city?: string | null
  /** Two-letter state code */
  state?: string | null
  zip?: string | null
  /** Two-letter country code */
  country?: string | null
  lat?: number | null
  lon?: number | null
  /** When the dealer was last seen in a listing, UTC */
  lastSeen: string
  /** URL of the dealer's listings (/listings?dealerId=); null when /listings holds none of its cars */
  listings?: string | null
}

export interface DealerResponse {
  data: Dealer
}

/** One dealer. A field with nothing on file is null. */
export interface Dealer {
  /** Dealer id */
  id: string
  /** Dealer name */
  name?: string | null
  /** The dealer group it belongs to */
  dealerGroupName?: string | null
  /** Phone number, E.164 */
  phone?: string | null
  /** Website domain */
  website?: string | null
  email?: string | null
  street?: string | null
  city?: string | null
  /** Two-letter state code */
  state?: string | null
  zip?: string | null
  /** Two-letter country code */
  country?: string | null
  lat?: number | null
  lon?: number | null
  /** Metropolitan area code */
  metro?: string | null
  /** Active listings */
  totalInventory?: number | null
  /** Active listings of new vehicles */
  newInventory?: number | null
  /** Active listings of used vehicles */
  usedInventory?: number | null
  /** Average price of its new vehicles, USD */
  avgNewPrice?: number | null
  /** Average price of its used vehicles, USD */
  avgUsedPrice?: number | null
  /** Average days on market */
  avgDom?: number | null
  /** Average days on market of its new vehicles */
  avgDomNew?: number | null
  /** Average days on market of its used vehicles */
  avgDomUsed?: number | null
  /** Average mileage of its used vehicles */
  avgUsedMileage?: number | null
}

// ── Request Parameter Types ─────────────────────────────────────────

/** GET /vin/{vin} query parameters */
export interface VinVinParams {
  /** Whether to allow a best-guess answer for a VIN that matches several styles. By default (false) the answer does not guess: style is null, trim is null unless it is settled (on /specs, a 207 whose specs holds only the fields every style shares), and trims and styles list the possibilities. true allows a single best-guess pick. Also accepted as the X-Ambiguity header. */
  ambiguity?: boolean
}

/** POST /vin/bulk query parameters */
export interface VinBulkParams {
  /** Whether to allow a best-guess answer for a VIN that matches several styles. By default (false) the answer does not guess: style is null, trim is null unless it is settled (on /specs, a 207 whose specs holds only the fields every style shares), and trims and styles list the possibilities. true allows a single best-guess pick. Also accepted as the X-Ambiguity header. */
  ambiguity?: boolean
}

/** GET /listings query parameters */
export interface ListingsParams {
  /** Page number to retrieve (starting from 1) */
  page?: number
  /** Number of listings to return per page. Maximum 500. Per-plan caps (Free/Starter: 20, Growth: 100, Scale: 500) will be enforced in a future release; callers will be emailed before the change ships. */
  limit?: number
  /** Opaque pagination token. Issued by the API in links.next at page 50+. Conflicts with ?page= — pick one mode. Follow the emitted cursor URL rather than constructing manually. */
  cursor?: string
  /** Sort field with optional direction. Format: <field> or <field>.<direction>. Supported fields: createdAt, updatedAt, price, miles, mileage, year. Direction: asc or desc (default asc). Default when omitted: updatedAt.desc. Single field only; multi-column sort, random, and distance are not supported. */
  sort?:
    | 'createdAt'
    | 'createdAt.asc'
    | 'createdAt.desc'
    | 'updatedAt'
    | 'updatedAt.asc'
    | 'updatedAt.desc'
    | 'price'
    | 'price.asc'
    | 'price.desc'
    | 'miles'
    | 'miles.asc'
    | 'miles.desc'
    | 'mileage'
    | 'mileage.asc'
    | 'mileage.desc'
    | 'year'
    | 'year.asc'
    | 'year.desc'
  /** The year of the vehicle. Use specific year (2018) or range (2018-2020) */
  'vehicle.year'?: string
  /** Vehicle manufacturer. Use comma for multiple: Ford,Chevrolet */
  'vehicle.make'?: string | string[]
  /** Vehicle model. Use comma for multiple: F-150,Silverado */
  'vehicle.model'?: string | string[]
  /** Trim level. Use comma for multiple: XLT,LT */
  'vehicle.trim'?: string | string[]
  /** Body class: `SUV`, `Car`, `Truck`, `Minivan`, `Van`, `Chassis`. For sedan, coupe and the like, use `vehicle.style` or `vehicle.type`. Use comma for multiple: SUV,Truck */
  'vehicle.bodyStyle'?: string | string[]
  /** Vehicle category, as the `vehicleType` facet lists it (Crossover, Truck, Sedan, ...). Use comma for multiple. Listings are cars and light trucks unless this names a class the default leaves out: `RV` (motorhomes, travel trailers, fifth wheels, campers), `Trailer` (utility, cargo, car-hauler, dump and equipment trailers), `Motorcycle` (motorcycles, ATVs, UTVs, snowmobiles, scooters, golf carts and low-speed vehicles), `Heavy Truck` (medium- and heavy-duty trucks and buses), `Equipment`, or `Other`. A class name may stand beside a category: `Truck,RV`. Pagination and facet links keep the classes named. */
  'vehicle.type'?: string | string[]
  /** Engine as the listing states it, matched as the whole value: `2.5L 4Cyl regular unleaded`. Use `*` for the rest of it (`2.0L*`). Use comma for multiple. */
  'vehicle.engine'?: string | string[]
  /** Transmission type. Use comma for multiple: automatic,manual */
  'vehicle.transmission'?: string | string[]
  /** Drivetrain (4WD, AWD, FWD, RWD). Use comma for multiple: AWD,4WD */
  'vehicle.drivetrain'?: string | string[]
  /** Interior color, matched as the whole name: `black` does not match `Black cloth`. Use comma for multiple: black,gray */
  'vehicle.interiorColor'?: string | string[]
  /** Exterior color, matched as the whole name: `white` does not match `Super White`. Use comma for multiple: white,black */
  'vehicle.exteriorColor'?: string | string[]
  /** Number of doors (2, 4, 5) */
  'vehicle.doors'?: number
  /** Vehicle price. Use range: 10000-20000 */
  'retailListing.price'?: string
  /** State where vehicle is located (e.g., CA) */
  'retailListing.state'?: string | string[]
  /** Vehicle mileage. Use range: 10000-20000 */
  'retailListing.miles'?: string
  /** Used vs new. `true` for used vehicles, `false` for new. */
  'retailListing.used'?: boolean
  /** Certified Pre-Owned flag. `true` filters to CPO listings. */
  'retailListing.cpo'?: boolean
  /** Fuel type. Use comma for multiple: Gasoline,Hybrid,Electric,Plug-In Hybrid,Diesel. */
  'vehicle.fuel'?: string | string[]
  /** Listing creation time (UTC). Accepts a date range: `2026-06-13-2026-06-15` (the 13th through the 15th, inclusive), a single whole period `2026-06` (all of June) or `2026-06-13` (that day), or an open-ended bound `2026-06-13-` (since) or `-2026-06-15` (until). Each side may be any precision: YYYY, YYYY-MM, YYYY-MM-DD, or YYYY-MM-DDTHH:MM:SS. The upper bound is inclusive of its whole period. One value, not a comma list. */
  createdAt?: string
  /** Listing last-updated time (UTC). Same range syntax as `createdAt`. */
  updatedAt?: string
  /** 5-digit ZIP code to center the search around. Pair with `distance` for radius search. */
  zip?: string
  /** Radius in miles from the `zip` ZIP code to include in results. */
  distance?: number
  /** Dealer ID as returned in `retailListing.dealerId`. Filter by it to return all listings for that dealer. Use comma for multiple. */
  dealerId?: string | string[]
  /** ZIP code(s) the dealer is located in. Distinct from the top-level `zip` (buyer-center for radius search). Use comma for multiple. */
  dealerZip?: string | string[]
  /** Squish VIN: positions 1-8 and 10-11 of the VIN, e.g. `4T1DAACKSU`. Returns listings whose VIN has them. Use comma for multiple. */
  'vehicle.squishVin'?: string | string[]
  /** Series as the listing states it, e.g. `SE 4dr Sedan (2.5L 4cyl gas/electric hybrid CVT)`. Use `*` for part of it (`*hybrid*`). Use comma for multiple. */
  'vehicle.series'?: string | string[]
  /** Body style in detail, e.g. `4dr SUV`, `Crew Cab Pickup`, `Sedan`, `Passenger Minivan`, `Cargo Van`. Use comma for multiple. */
  'vehicle.style'?: string | string[]
  /** Number of cylinders: a number (`4`), a comma list (`4,6`) or a range (`6-8`). */
  'vehicle.cylinders'?: string
  /** Seating capacity: a number (`7`), a comma list or a range (`7-8`). */
  'vehicle.seats'?: string
  /** Base MSRP of the style, in dollars: a number or a range (`30000-45000`, `50000-`). */
  'vehicle.baseMsrp'?: string
  /** Base invoice price of the style, in dollars: a number or a range (`25000-40000`). */
  'vehicle.baseInvoice'?: string
  /** City the listing is in. Use comma for multiple. */
  'retailListing.city'?: string | string[]
  /** Dealer name as the listing states it, matched as the whole name. Use `*` for part of it (`*Nissan*`). To find a dealer by part of its name, `dealerName` is simpler. Use comma for multiple. */
  'retailListing.dealer'?: string | string[]
  /** Number of photos: a number or a range (`10-` for 10 or more). */
  'retailListing.photoCount'?: string
  /** `true` for vehicles whose history reports an accident, `false` for those reporting none. Listings without a history match neither. */
  'history.accidents'?: boolean
  /** Number of accidents the history reports: a number or a range, `0` for none and `1-` for one or more. */
  'history.accidentCount'?: string
  /** `true` for one-owner vehicles, `false` for those whose history reports more than one owner. Listings without a history match neither. */
  'history.oneOwner'?: boolean
  /** Number of owners the history reports: a number or a range (`1-2`). */
  'history.ownerCount'?: string
  /** `true` for vehicles whose history reports personal use. Only `true` is recorded, so `false` matches nothing. */
  'history.personalUse'?: boolean
  /** Use the vehicle history reports: `Personal Use`, `Rental Use`, `Multiple Use`, `Lease`, `Corporate Fleet`, `Commercial Use`, `Corporate Use`, `Government Use`, `Taxi Use`. Use comma for multiple. */
  'history.usageType'?: string | string[]
  /** Dealer name or part of it, case ignored (`Autohaus`). Returns the listings of every dealer whose name contains it, across its locations. A name no dealer has returns no listings. */
  dealerName?: string
  /** Dealer website domain, bare: `rocklandnissan.com`, not a URL. Use comma for multiple. */
  dealerDomain?: string | string[]
  /** Miles around `dealerZip`: returns listings of dealers within this distance of that ZIP code. Requires `dealerZip`, one ZIP code. */
  dealerRadius?: number
  /** Opt in to listings with `retailListing.price = null`. Off by default; zero/null-price rows are filtered out unless set to `true`. */
  includeUnpriced?: boolean
  /** Opt in to listings without a dealer page link; their `retailListing.vdp` is null. Off by default. */
  includeNoVdp?: boolean
  /** Opt in to listings without photos; their `retailListing.primaryImage` is null. Off by default. */
  includeNoPhotos?: boolean
  /** Opt-in response extensions. `total` adds `"total": <number>` (matching rows ignoring pagination). `facets` adds a `"facets": {...}` object with bucketed counts and drill-down URLs per filterable dimension. Pass either or both as a comma-separated list; order is not significant (`?includes=total,facets` and `?includes=facets,total` are equivalent). */
  includes?: string | ('total' | 'facets')[]
  /** Comma-separated list of field paths to project, e.g. `vehicle.vin,vehicle.year,retailListing.price`. Nested fields require dot notation (`vehicle.vin`, not `vin`); top-level fields without a nested equivalent (`createdAt`, `updatedAt`, `location`) use their bare name. When set, `data[]` rows come back with flat dot-keyed properties (e.g. `"vehicle.year": 2025`) rather than the nested objects of the default response. Omit to receive the full default response. */
  select?: string | string[]
  /** VIN to look up; use comma for several. Answers 404 when none of them is listed. For one VIN, `/listings/{vin}` is the same lookup. */
  'vehicle.vin'?: string | string[]
}

/** GET /incentives/{vin} query parameters */
export interface IncentivesVinParams {
  /** US ZIP code the offers apply in; `zipcode` is also accepted. Defaults to the ZIP code of the location the request comes from. */
  zip?: string
}

/** GET /incentives query parameters */
export interface IncentivesParams {
  /** Make, e.g. Toyota */
  make: string
  /** Model, e.g. RAV4. Without it, every model of the make. */
  model?: string
  /** US ZIP code the offers apply in; `zipcode` is also accepted. Defaults to the ZIP code of the location the request comes from. */
  zip?: string
  /** Model year. Without it, offers cover last year, this year and next year. */
  year?: number
}

/** GET /dealers query parameters */
export interface DealersParams {
  /** Dealer name, or part of it; case-insensitive */
  name?: string
  /** Dealer website domain, e.g. roundrockhyundai.com */
  domain?: string
  /** US ZIP code */
  zip?: string
  /** Miles around `zip`; needs `zip` */
  radius?: number
  /** Two-letter state code */
  state?: string
  /** Dealers with at least one current listing of this make */
  make?: string
  /** Results per page */
  limit?: number
  /** Results to skip */
  offset?: number
}

/** GET /specs/{vin} query parameters */
export interface SpecsVinParams {
  /** Whether to allow a best-guess answer for a VIN that matches several styles. By default (false) the answer does not guess: style is null, trim is null unless it is settled (on /specs, a 207 whose specs holds only the fields every style shares), and trims and styles list the possibilities. true allows a single best-guess pick. Also accepted as the X-Ambiguity header. */
  ambiguity?: boolean
}

/** GET /recalls/{vin} query parameters */
export interface RecallsVinParams {
  /** Whether `internationalRecalls` lists the recalls issued in the UK, the Netherlands, France, the EU, Germany and Canada for the vehicle's make and model. On by default. With `false` (`0` and `no` also work, in any case), `internationalRecalls` is an empty array, `internationalRecallCount` is 0 and no overseas catalog is asked. The list has each recall once per region, at most 100 per region. The UK, Germany and Canada say which years a recall covers, so their lists hold only the recalls that can cover the vehicle's model year; the Netherlands, France and the EU do not, so theirs cover the model in any year. They are matched by make and model, not by VIN, so a listed recall may not apply to this vehicle. */
  international?: boolean | 'true' | 'false'
  /** Make to use instead of the one decoded from the VIN. The recalls returned are those of the make, model and year used, so a VIN that does not decode gets its recalls when `make`, `model` and `year` are all given. */
  make?: string
  /** Model to use instead of the one decoded from the VIN. */
  model?: string
  /** Model year to use instead of the one decoded from the VIN. */
  year?: string
}

/** GET /tco/{vin} query parameters */
export interface TcoVinParams {
  /** 5-digit ZIP code for location-based calculations (insurance, taxes, fees) */
  zip?: string
  /** 5-digit ZIP code for delivery/transport calculations */
  fromZip?: string
}

/** GET /payments/{vin} query parameters */
export interface PaymentsVinParams {
  /** Vehicle sales price. Defaults to the vehicle's estimated used retail value, else 25000 */
  price?: number
  /** 5-digit ZIP code for tax, fee and rate calculations. Defaults to your account ZIP code, else 94020 */
  zip?: string
  /** Dealer documentation fee. Financed in the loan amount; taxed where the state taxes it; never in totalTaxesAndFees */
  docFee?: number
  /** Trade-in vehicle value */
  tradeIn?: number
  /** Down payment amount */
  downPayment?: number
  /** Loan term in months (`term` is accepted too). Rates are quoted for 36, 48, 60, 72 and 84 months; for any other term, pass interestRate */
  loanTerm?: number
  /** Borrower credit score, used to quote the interest rate */
  creditScore?: string
  /** Annual interest rate (APR, %) to price the loan at, instead of the quoted rate for the term. Quoted rates are used-auto loan rates; for an RV, motorcycle or other non-car loan, pass your lender's rate */
  interestRate?: number
}

/** GET /values/{vin} query parameters */
export interface ValuesVinParams {
  /** The car's odometer reading, in whole miles (digits only, no commas). Without it, the values are at the miles on the newest listing we hold for the VIN, else at the typical mileage for its year, make and model; the answer's mileage and mileageSource say which. Anything other than a whole number from 0 to 999999 is a 400 INVALID_PARAMETER. */
  mileage?: number
  /** The car's condition, best first: Excellent, Clean, Average or Rough (any case). Without it, Clean. Anything else is a 400 INVALID_PARAMETER naming the four. */
  condition?: 'Excellent' | 'Clean' | 'Average' | 'Rough'
  /** The ZIP code to value the car in (5 digits; ZIP+4 is taken as its first five). Without it, the values are national. Anything else is a 400 INVALID_PARAMETER. */
  zip?: string
  /** The car's trim, to choose among the styles the VIN matches (as listed in styles[].trim; case and punctuation do not matter). A trim one style has prices that style; one several share lists them. A trim that is none of the VIN's is a 400 INVALID_PARAMETER listing its trims. */
  trim?: string
  /** The car's style, to choose among the styles the VIN matches: its full name (styles[].name) or its body. With trim, both must match. A style that is none of the VIN's is a 400 INVALID_PARAMETER listing its styles. */
  style?: string
  /** Whether to allow a best-guess answer for a VIN that matches several styles. By default (false) the answer does not guess: style is null, trim is null unless it is settled (on /specs, a 207 whose specs holds only the fields every style shares), and trims and styles list the possibilities. true allows a single best-guess pick. Also accepted as the X-Ambiguity header. */
  ambiguity?: boolean
}

/** GET /apr/{vin} query parameters */
export interface AprVinParams {
  /** 5-digit ZIP code the rates are quoted for. Defaults to your account ZIP code, else 90210 */
  zip?: string
  /** Borrower credit score */
  creditScore?: string
  /** Age of the vehicle in years. Defaults to the years since its model year (at least 1) */
  vehicleAge?: number
  /** Vehicle mileage. Defaults to 12,000 miles a year of age */
  vehicleMileage?: number
}

/** GET /build/{vin} query parameters */
export interface BuildVinParams {
  /** Whether to add `build.standardEquipment`: what the vehicle ships with as standard, each line with its code where one is known. Only `true` or `1` adds it; any other value leaves it off. Never adds a cost. */
  includeStandard?: boolean
  /** Present in the query, with any value or none (`?array`), to answer `options`, `interiorColor` and `exteriorColor` as lists: each option `{ id, name }`, each color `{ name, colorCode, code }`, where `code` is the manufacturer's color code. A line with no known code has no `id`. Without it, they are objects. */
  array?: string
  /** Whether to allow a best-guess trim for a VIN that matches several trims, when no record of this VIN names one. By default (false) `build.trim` is the trim on record, or absent. Only `true` allows the single best-guess pick. Also accepted as the X-Ambiguity header. */
  ambiguity?: boolean
}

/** GET /openrecalls/{vin} query parameters */
export interface OpenrecallsVinParams {
  /** When `true`, the response includes an additional `recalls` array carrying the full make/model/year recall catalog, including remedied campaigns, alongside the open-only `data` array. It lists each campaign once, plus any of the VIN's open recalls whose campaign the catalog does not list. Catalog records use the field names of `data` records but carry only what the catalog supplies (no `mfrCampaignNumber`, `remedyAvailable`, `mfrNotes` or `isSafetyRecall`); an open recall added from `data` appears as it does there. When no catalog is available, `recalls` holds only the VIN's open recalls, and is an empty array if there are none. */
  recalls?: boolean | 'true' | 'false'
}

/** GET /taxes/{vin} query parameters */
export interface TaxesVinParams {
  /** The vehicle price. Defaults to 25000 if not provided. */
  price?: number
  /** The ZIP code of the location. If not provided, defaults to user zipcode or 94020. */
  zip?: string
  /** Dealer documentation fee. Taxed where the state's law taxes it (see taxDocFee); never part of totalTaxesAndFees, and echoed in fees.docFee. Defaults to 200 if not provided. */
  docFee?: number
  /** Whether the documentation fee is part of the taxable price. Unset follows the state's law (taxed in, for example, CA, FL, GA, NC, CO, IL, VA, MD; not in TX, PA, WA). `false` never taxes it; `true` always does. */
  taxDocFee?: boolean
  /** Trade-in value to deduct from taxable amount. Defaults to 0 if not provided. */
  tradeIn?: number
  /** Interest rate for financing calculations. Defaults to 9.99 if not provided. */
  rate?: number
  /** Down payment amount. Defaults to 0 if not provided. */
  downPayment?: number
  /** Loan term in months. Defaults to 72 if not provided. */
  months?: number
}

// ── Discovered Paths ────────────────────────────────────────────────
// GET /photos/{vin}
// GET /vin/{vin}
// POST /vin/bulk
// GET /listings
// GET /listings/{vin}
// GET /incentives/{vin}
// GET /incentives
// GET /dealers
// GET /dealers/{id}
// GET /specs/{vin}
// GET /recalls/{vin}
// GET /tco/{vin}
// GET /payments/{vin}
// GET /values/{vin}
// GET /apr/{vin}
// GET /build/{vin}
// GET /openrecalls/{vin}
// GET /plate/{state}/{plate}
// GET /taxes/{vin}
