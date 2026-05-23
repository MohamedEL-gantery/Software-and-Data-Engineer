import {
  NUMBER_OF_LOCATIONS_MIN,
  YEAR_FOUNDED_MIN,
  yearFoundedMax,
} from '../models/brand.model';

/** Raw MongoDB document shape before transformation (intentionally messy). */
export interface RawBrandDocument {
  _id?: unknown;
  brandName?: unknown;
  yearFounded?: unknown;
  yearCreated?: unknown;
  yearsFounded?: unknown;
  headquarters?: unknown;
  hqAddress?: unknown;
  numberOfLocations?: unknown;
  locationsCount?: unknown;
  totalLocations?: unknown;
  brand?: unknown;
  [key: string]: unknown;
}

const YEAR_ALTERNATE_FIELDS = ['yearFounded', 'yearCreated', 'yearsFounded'] as const;
const LOCATIONS_ALTERNATE_FIELDS = [
  'numberOfLocations',
  'locationsCount',
  'totalLocations',
] as const;

function parsePositiveInteger(value: unknown): number | null {
  if (value === null || value === undefined) {
    return null;
  }
  if (typeof value === 'number' && Number.isFinite(value)) {
    const rounded = Math.trunc(value);
    return rounded >= 1 ? rounded : null;
  }
  if (typeof value === 'string') {
    const trimmed = value.trim();
    if (/^\d+$/.test(trimmed)) {
      const parsed = Number.parseInt(trimmed, 10);
      return parsed >= 1 ? parsed : null;
    }
  }
  return null;
}

function parseYear(value: unknown): number | null {
  if (value === null || value === undefined) {
    return null;
  }
  if (typeof value === 'number' && Number.isFinite(value)) {
    const rounded = Math.trunc(value);
    return rounded >= YEAR_FOUNDED_MIN && rounded <= yearFoundedMax()
      ? rounded
      : null;
  }
  if (typeof value === 'string') {
    const trimmed = value.trim();
    if (/^\d{4}$/.test(trimmed)) {
      const parsed = Number.parseInt(trimmed, 10);
      return parsed >= YEAR_FOUNDED_MIN && parsed <= yearFoundedMax()
        ? parsed
        : null;
    }
  }
  return null;
}

function firstValidYear(doc: RawBrandDocument): number | null {
  for (const field of YEAR_ALTERNATE_FIELDS) {
    const parsed = parseYear(doc[field]);
    if (parsed !== null) {
      return parsed;
    }
  }
  return null;
}

function firstValidLocations(doc: RawBrandDocument): number | null {
  for (const field of LOCATIONS_ALTERNATE_FIELDS) {
    const parsed = parsePositiveInteger(doc[field]);
    if (parsed !== null) {
      return parsed;
    }
  }
  return null;
}

function resolveBrandName(doc: RawBrandDocument): string {
  if (typeof doc.brandName === 'string' && doc.brandName.trim()) {
    return doc.brandName.trim();
  }
  if (
    doc.brand &&
    typeof doc.brand === 'object' &&
    !Array.isArray(doc.brand) &&
    'name' in doc.brand &&
    typeof (doc.brand as { name: unknown }).name === 'string'
  ) {
    return (doc.brand as { name: string }).name.trim();
  }
  return '';
}

function resolveHeadquarters(doc: RawBrandDocument): string {
  if (typeof doc.headquarters === 'string' && doc.headquarters.trim()) {
    return doc.headquarters.trim();
  }
  if (typeof doc.hqAddress === 'string' && doc.hqAddress.trim()) {
    return doc.hqAddress.trim();
  }
  return '';
}

export interface TransformedBrand {
  brandName: string;
  yearFounded: number;
  headquarters: string;
  numberOfLocations: number;
}

export function transformBrandDocument(doc: RawBrandDocument): TransformedBrand {
  return {
    brandName: resolveBrandName(doc),
    yearFounded: firstValidYear(doc) ?? YEAR_FOUNDED_MIN,
    headquarters: resolveHeadquarters(doc),
    numberOfLocations: firstValidLocations(doc) ?? NUMBER_OF_LOCATIONS_MIN,
  };
}

/** Fields to remove from documents after transformation. */
export const LEGACY_FIELDS_TO_UNSET = [
  'yearCreated',
  'yearsFounded',
  'hqAddress',
  'locationsCount',
  'totalLocations',
  'brand',
] as const;
