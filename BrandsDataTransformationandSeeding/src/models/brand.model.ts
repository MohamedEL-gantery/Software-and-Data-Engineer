import mongoose, { Document, Schema } from 'mongoose';

export const YEAR_FOUNDED_MIN = 1600;
export const NUMBER_OF_LOCATIONS_MIN = 1;

export const yearFoundedMax = (): number => new Date().getFullYear();

export interface IBrand {
  brandName: string;
  yearFounded: number;
  headquarters: string;
  numberOfLocations: number;
}

export interface IBrandDocument extends IBrand, Document {
  createdAt: Date;
  updatedAt: Date;
}

const brandSchema = new Schema<IBrandDocument>(
  {
    brandName: {
      type: String,
      required: [true, 'Brand name is required'],
      trim: true,
    },
    yearFounded: {
      type: Number,
      required: [true, 'Year founded is required'],
      min: [YEAR_FOUNDED_MIN, 'Year founded seems too old'],
      max: [yearFoundedMax(), 'Year founded cannot be in the future'],
    },
    headquarters: {
      type: String,
      required: [true, 'Headquarters location is required'],
      trim: true,
    },
    numberOfLocations: {
      type: Number,
      required: [true, 'Number of locations is required'],
      min: [NUMBER_OF_LOCATIONS_MIN, 'There should be at least one location'],
    },
  },
  {
    timestamps: true,
    collection: process.env.COLLECTION_NAME ?? 'brands',
  },
);

export const Brand = mongoose.model<IBrandDocument>('Brand', brandSchema);
