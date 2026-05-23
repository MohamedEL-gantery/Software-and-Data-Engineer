import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '../.env') });

export const MONGODB_URI =
  process.env.MONGODB_URI ?? 'mongodb://127.0.0.1:27017/brands_db';
export const DB_NAME = process.env.DB_NAME ?? 'brands_db';
export const COLLECTION_NAME = process.env.COLLECTION_NAME ?? 'brands';
export const BRANDS_JSON_PATH = path.resolve(__dirname, '../brands.json');
export const EXPORT_JSON_PATH = path.resolve(__dirname, '../output/brands-export.json');
