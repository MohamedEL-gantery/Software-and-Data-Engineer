import mongoose from "mongoose";
import fs from "fs";
import {
  BRANDS_JSON_PATH,
  COLLECTION_NAME,
  DB_NAME,
  MONGODB_URI,
} from "../config";

interface ExtendedJsonOid {
  $oid: string;
}

interface RawJsonBrand {
  _id?: ExtendedJsonOid | string;
  [key: string]: unknown;
}

function parseObjectId(
  value: ExtendedJsonOid | string | undefined,
): mongoose.Types.ObjectId | undefined {
  if (!value) {
    return undefined;
  }
  if (typeof value === "string") {
    return new mongoose.Types.ObjectId(value);
  }
  if (typeof value === "object" && "$oid" in value) {
    return new mongoose.Types.ObjectId(value.$oid);
  }
  return undefined;
}

async function importBrands(): Promise<void> {
  const raw = fs.readFileSync(BRANDS_JSON_PATH, "utf-8");
  const documents = JSON.parse(raw) as RawJsonBrand[];

  await mongoose.connect(MONGODB_URI);
  const db = mongoose.connection.db;
  if (!db) {
    throw new Error("Database connection is not ready");
  }

  const collection = db.collection(COLLECTION_NAME);
  await collection.drop().catch(() => undefined);

  const prepared = documents.map((doc) => {
    const { _id, ...rest } = doc;
    const objectId = parseObjectId(_id);
    return objectId ? { _id: objectId, ...rest } : rest;
  });

  await collection.insertMany(prepared);
  console.log(
    `Imported ${prepared.length} documents into ${DB_NAME}.${COLLECTION_NAME}`,
  );
  await mongoose.disconnect();
}

importBrands().catch((error: unknown) => {
  console.error("Import failed:", error);
  process.exit(1);
});
