import { connectDatabase, disconnectDatabase } from "../db/connect";
import { SEED_CASES } from "../seed/seed-cases";
import { Brand } from "../models/brand.model";

async function seedBrands(): Promise<void> {
  await connectDatabase();

  for (const seedCase of SEED_CASES) {
    const brand = new Brand(seedCase.data);
    const validationError = brand.validateSync();
    if (validationError) {
      throw new Error(
        `Seed case ${seedCase.caseId} failed validation: ${validationError.message}`,
      );
    }
    await brand.save();
  }

  await disconnectDatabase();
}

seedBrands().catch((error: unknown) => {
  console.error("Seeding failed:", error);
  process.exit(1);
});
