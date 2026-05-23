# Brands Data Transformation & Seeding

Node.js + TypeScript + Mongoose pipeline that imports sample brand data, transforms it **in place** (same `_id`, same collection), seeds 10 additional test documents, and exports the final collection.

## Prerequisites

- Node.js 18+
- MongoDB running locally (default: `mongodb://127.0.0.1:27017`)

## Setup

```bash
npm install
cp .env.example .env   # optional — defaults work for local MongoDB
```

## Project Structure

```
src/
  models/brand.model.ts          # Mongoose schema (matches provided brands-schema)
  transform/brand-transformer.ts # Brand-specific transformation logic
  seed/seed-cases.ts             # 10 differentiated seed scenarios
  scripts/
    import-brands.ts             # Load brands.json into MongoDB
    transform-brands.ts          # In-place transform + validate
    seed-brands.ts               # Insert 10 new brands
    export-brands.ts             # Export collection to JSON
    generate-seed-documentation.ts
docs/
  seed-data-cases.xlsx           # Seed case documentation
output/
  brands-export.json             # Final export (20 documents)
```

## Run the Full Pipeline

```bash
npm run pipeline
```

Or step by step:

| Step | Command | Description |
|------|---------|-------------|
| 1 | `npm run import` | Drops and reloads `brands` from `brands.json` (preserves original `_id`s) |
| 2 | `npm run transform` | Transforms each document in place; validates with Mongoose |
| 3 | `npm run seed` | Inserts 10 new valid brand documents |
| 4 | `npm run export` | Writes `output/brands-export.json` |

Generate the Excel seed documentation:

```bash
npm run generate-seed-doc
```

## Transformation Rules (Task 1)

The transformer is **specific to the Brands schema** and handles these inconsistencies from the source data:

| Target field | Source fields (priority order) | Fallback |
|--------------|-------------------------------|----------|
| `brandName` | `brandName`, `brand.name` | — (required; empty string fails validation) |
| `yearFounded` | `yearFounded`, `yearCreated`, `yearsFounded` | **1600** (schema minimum) |
| `headquarters` | `headquarters`, `hqAddress` | — (required) |
| `numberOfLocations` | `numberOfLocations`, `locationsCount`, `totalLocations` | **1** (schema minimum) |

Additional cleanup:

- Removes legacy fields: `yearCreated`, `yearsFounded`, `hqAddress`, `brand`, etc.
- Coerces valid numeric strings (e.g. `"1970"`) to numbers
- Rejects invalid strings (e.g. `"decet"`, `"tantillus"`) and applies fallbacks
- Uses `findByIdAndUpdate` on the **same** `_id` in the **same** `brands` collection with `runValidators: true`

### Expected transformation outcomes (original 10 documents)

| Original issue | Resolution |
|----------------|------------|
| `yearCreated` instead of `yearFounded` | Mapped to `yearFounded` |
| `yearsFounded` typo | Mapped to `yearFounded` |
| Invalid year/location strings | Schema minimums (1600 / 1) |
| `hqAddress` instead of `headquarters` | Mapped to `headquarters` |
| `brand.name` nested name | Mapped to `brandName` |
| Legacy `brand` object/string | Unset after transform |

## Seed Cases (Task 2)

Ten scenarios cover boundary values, unicode, special characters, and scale outliers. Details are in [`docs/seed-data-cases.xlsx`](docs/seed-data-cases.xlsx).

## Export (Task 3)

After transform + seed, `npm run export` writes all 20 documents to `output/brands-export.json`.

## Configuration

Environment variables (`.env`):

| Variable | Default |
|----------|---------|
| `MONGODB_URI` | `mongodb://127.0.0.1:27017/brands_db` |
| `DB_NAME` | `brands_db` |
| `COLLECTION_NAME` | `brands` |

## Source Files

- Sample data: [brands.json](https://drive.google.com/file/d/1PcLTPciWjc-BD_XXuNJjey6F7x_2QZ_Q/view?usp=sharing)
- Reference schema: [brands-schema.ts](https://drive.google.com/file/d/1mFEZy87cXsvNzQ1DBrPE8LXfaJ18ActE/view?usp=drive_link)
