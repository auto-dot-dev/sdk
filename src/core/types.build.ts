/**
 * GET /build/{vin}: the 200 and the 207 under the names the SDK exports. The fields come from the generated types; by
 * hand are `missing[]`, the 207's envelope and catalog, and the two shapes `array` chooses between
 * (auto-dot-dev/sdk#14).
 */

import type {
  OemBuildColorLine,
  OemBuildDataResponse,
  OemBuildOptionLine,
  OemBuildPartialResponse,
} from './types.generated'

type SpecBuild = OemBuildDataResponse['build']
type SpecPartialBuild = NonNullable<OemBuildPartialResponse['build']>

/** The fields `array` turns from maps into lists. */
type Shaped = 'options' | 'interiorColor' | 'exteriorColor'
/** Optional in the spec, required here since the first release: loosening them would break typed callers. */
type Kept = 'confidence' | 'drivetrain' | 'engine' | 'series' | 'style' | 'transmission' | 'trim'

interface BuildFields extends Omit<SpecBuild, Shaped | Kept>, Required<Pick<SpecBuild, Kept>> {}

export interface Build extends BuildFields {
  /** Each option's code (or its name, where no code is known) mapped to its description. */
  options: Record<string, string>
  /** Color name mapped to a hex swatch. */
  interiorColor: Record<string, string>
  /** Color name mapped to a hex swatch. */
  exteriorColor: Record<string, string>
}

/** The build with `array: true`: options and colors as lists, each line with its manufacturer code where known. */
export interface BuildLists extends BuildFields {
  options?: OemBuildOptionLine[]
  interiorColor?: OemBuildColorLine[]
  exteriorColor?: OemBuildColorLine[]
}

/** What is certain for a VIN that no record builds; the rest is named in the 207's `missing`. */
export interface PartialBuild extends Omit<SpecPartialBuild, 'options'> {
  options?: Record<string, string>
}

export interface PartialBuildLists extends Omit<SpecPartialBuild, 'options'> {
  options?: OemBuildOptionLine[]
}

/** The 200. `missing` is present only when a field below is absent for this VIN; `build` is unchanged. */
export interface BuildResponse<B = Build> {
  build: B
  missing?: MissingField[]
}

/** A build field no source held for this VIN; a base vehicle's options are never one. */
export interface MissingField {
  field: 'interiorColor' | 'exteriorColor' | 'options'
  /** `not_yet_available` when the model year is ahead of the catalog; else no source held it for this VIN. */
  reason: 'no_vin_record' | 'not_yet_available'
}

/** Why a 207 has no build (an invalid VIN is a 404, never a 207). Only `not_yet_available` is worth asking about again. */
export type BuildMissReason = 'no_build_record' | 'not_yet_available' | 'market_not_covered' | 'class_not_covered'

/**
 * The 207 Multi-Status partial answer: a car we can name but no record builds. Not an error, not billed.
 * Most HTTP clients treat a 207 as ok, and its `build` may hold some fields, so branch on `isPartialBuild`.
 */
export interface BuildPartialResponse<B = PartialBuild> {
  vehicle: BuildVehicle
  /** Only what is certain for this VIN; null when nothing beyond the car is. */
  build: B | null
  /** Beside a `build`: every field it does not hold, and why. */
  missing?: OemBuildPartialResponse['missing']
  /** What the matched style ships with; null when no style is known or the miss is coverage. */
  catalog: BuildCatalog | null
  reason: BuildMissReason
  retryable: boolean
}

/** What a decoder said about the VIN on a 207. `msrp` only when the catalog lists one style. */
export interface BuildVehicle {
  vin: string
  year: number
  make: string
  model: string
  trim?: string
  body?: string
  msrp?: number
}

/** The style-level catalog on a 207: not VIN-specific, never a fabricated build. */
export interface BuildCatalog {
  vinSpecific: false
  styles: BuildCatalogStyle[]
  standardEquipment: string[]
  availableOptions: BuildCatalogOption[]
  exteriorColors: BuildCatalogColor[]
  interiorColors: BuildCatalogColor[]
}

export interface BuildCatalogStyle {
  styleId: string
  name: string
  trim?: string
  confidence?: number
  msrp?: number
}

/** `code` is null when the option name has no manufacturer code in the dictionary. */
export interface BuildCatalogOption {
  code: string | null
  name: string
}

export interface BuildCatalogColor {
  name: string
  colorCode?: string
}

/** What `build(vin)` resolves with: the 200 or the 207. */
export type BuildResult = BuildResponse | BuildPartialResponse

/** What `build(vin, { array: true })` resolves with. */
export type BuildListsResult = BuildResponse<BuildLists> | BuildPartialResponse<PartialBuildLists>

/** True for the 207. Only a 207 states a `reason`; its `build` may be null or hold some fields. */
export const isPartialBuild = <R extends BuildResult | BuildListsResult>(
  result: R,
): result is Extract<R, { reason: BuildMissReason }> => 'reason' in result
