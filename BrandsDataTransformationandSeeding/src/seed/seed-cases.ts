import { faker } from '@faker-js/faker';

faker.seed(42);

import {
  NUMBER_OF_LOCATIONS_MIN,
  YEAR_FOUNDED_MIN,
  yearFoundedMax,
  IBrand,
} from '../models/brand.model';

export interface SeedCase {
  caseId: number;
  caseName: string;
  description: string;
  differentiator: string;
  data: IBrand;
}

export const SEED_CASES: SeedCase[] = [
  {
    caseId: 1,
    caseName: 'Typical valid brand',
    description: 'Standard brand with mid-range year and locations',
    differentiator: 'All fields within normal ranges; baseline happy path',
    data: {
      brandName: faker.company.name(),
      yearFounded: faker.number.int({ min: 1950, max: 2010 }),
      headquarters: `${faker.location.city()}, ${faker.location.country()}`,
      numberOfLocations: faker.number.int({ min: 10, max: 500 }),
    },
  },
  {
    caseId: 2,
    caseName: 'Minimum founding year',
    description: 'Brand founded at schema minimum year (1600)',
    differentiator: `yearFounded = ${YEAR_FOUNDED_MIN} (schema minimum)`,
    data: {
      brandName: 'Heritage Colonial Traders',
      yearFounded: YEAR_FOUNDED_MIN,
      headquarters: 'Boston, United States',
      numberOfLocations: 45,
    },
  },
  {
    caseId: 3,
    caseName: 'Current-year founding',
    description: 'Brand founded in the current calendar year',
    differentiator: `yearFounded = ${yearFoundedMax()} (schema maximum / current year)`,
    data: {
      brandName: 'Nova Launch Collective',
      yearFounded: yearFoundedMax(),
      headquarters: 'Austin, United States',
      numberOfLocations: 3,
    },
  },
  {
    caseId: 4,
    caseName: 'Minimum location count',
    description: 'Single-location brand at schema floor',
    differentiator: `numberOfLocations = ${NUMBER_OF_LOCATIONS_MIN} (schema minimum)`,
    data: {
      brandName: 'Solo Roastery',
      yearFounded: 2018,
      headquarters: 'Portland, United States',
      numberOfLocations: NUMBER_OF_LOCATIONS_MIN,
    },
  },
  {
    caseId: 5,
    caseName: 'Global enterprise scale',
    description: 'Very large multinational with high location count',
    differentiator: 'numberOfLocations = 25000 (enterprise-scale outlier)',
    data: {
      brandName: 'Planetary Retail Group',
      yearFounded: 1920,
      headquarters: 'London, United Kingdom',
      numberOfLocations: 25000,
    },
  },
  {
    caseId: 6,
    caseName: 'Long brand name',
    description: 'Tests trimming and storage of an extended brand name string',
    differentiator: 'brandName length > 60 characters with intentional spacing',
    data: {
      brandName:
        '  International Artisanal Organic Fair-Trade Coffee & Tea Merchants Consortium  ',
      yearFounded: 2005,
      headquarters: 'Seattle, United States',
      numberOfLocations: 120,
    },
  },
  {
    caseId: 7,
    caseName: 'Special characters in name',
    description: 'Brand name containing punctuation and symbols',
    differentiator: 'brandName includes &, apostrophe, and hyphen',
    data: {
      brandName: "O'Reilly & Sons — Tech™",
      yearFounded: 1999,
      headquarters: 'Dublin, Ireland',
      numberOfLocations: 88,
    },
  },
  {
    caseId: 8,
    caseName: 'Unicode headquarters',
    description: 'Non-ASCII characters in headquarters field',
    differentiator: 'headquarters uses Japanese and Arabic script',
    data: {
      brandName: 'Sakura Dining',
      yearFounded: 1987,
      headquarters: '東京, 日本 / دبي, الإمارات',
      numberOfLocations: 340,
    },
  },
  {
    caseId: 9,
    caseName: 'Recent startup',
    description: 'Young brand with moderate footprint',
    differentiator: 'yearFounded within last 3 years; small regional chain',
    data: {
      brandName: 'CloudBite Kitchens',
      yearFounded: yearFoundedMax() - 2,
      headquarters: 'Berlin, Germany',
      numberOfLocations: 12,
    },
  },
  {
    caseId: 10,
    caseName: 'Century-old institution',
    description: 'Historic brand near lower year bound but not minimum',
    differentiator: 'yearFounded = 1850; numberOfLocations = 750 (mature mid-size)',
    data: {
      brandName: 'Continental Steamworks',
      yearFounded: 1850,
      headquarters: 'Zurich, Switzerland',
      numberOfLocations: 750,
    },
  },
];
