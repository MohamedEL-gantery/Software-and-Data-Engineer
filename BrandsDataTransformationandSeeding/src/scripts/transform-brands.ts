import { connectDatabase, disconnectDatabase } from "../db/connect";
import { Brand } from "../models/brand.model";
import mongoose from "mongoose";
import {
  LEGACY_FIELDS_TO_UNSET,
  RawBrandDocument,
  transformBrandDocument,
} from "../transform/brand-transformer";

async function transformBrandsInPlace(): Promise<void> {
  await connectDatabase();

  type LeanBrand = RawBrandDocument & { _id: mongoose.Types.ObjectId };
  const brands = (await Brand.find({}).lean()) as LeanBrand[];

  for (const brand of brands) {
    const transformed = transformBrandDocument(brand);
    const unsetPayload = Object.fromEntries(
      LEGACY_FIELDS_TO_UNSET.map((field) => [field, ""]),
    );

    const updated = await Brand.findByIdAndUpdate(
      brand._id,
      {
        $set: transformed,
        $unset: unsetPayload,
      },
      {
        new: true,
        runValidators: true,
        strict: false,
      },
    );

    if (!updated) {
      throw new Error(`Failed to update brand ${brand._id.toString()}`);
    }

    const validationError = updated.validateSync();
    if (validationError) {
      throw new Error(
        `Validation failed for ${brand._id.toString()}: ${validationError.message}`,
      );
    }
  }

  await disconnectDatabase();
}

transformBrandsInPlace().catch((error: unknown) => {
  console.error("Transformation failed:", error);
  process.exit(1);
});
