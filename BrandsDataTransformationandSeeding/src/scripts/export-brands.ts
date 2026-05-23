import { connectDatabase, disconnectDatabase } from "../db/connect";
import { Brand } from "../models/brand.model";
import { EXPORT_JSON_PATH } from "../config";
import path from "path";
import fs from "fs";

async function exportBrands(): Promise<void> {
  await connectDatabase();

  const brands = await Brand.find({}).sort({ createdAt: 1 }).lean();
  const outputDir = path.dirname(EXPORT_JSON_PATH);
  fs.mkdirSync(outputDir, { recursive: true });

  const serialized = JSON.stringify(brands, null, 2);
  fs.writeFileSync(EXPORT_JSON_PATH, serialized, "utf-8");

  await disconnectDatabase();
  console.log(`Exported ${brands.length} documents to ${EXPORT_JSON_PATH}`);
}

exportBrands().catch((error: unknown) => {
  console.error("Export failed:", error);
  process.exit(1);
});
