import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ _id: false })
class GeoLocation {
  @Prop({
    type: String,
    enum: ['Point'],
    default: 'Point',
  })
  type: string;

  @Prop({
    type: [Number],
    required: true,
  })
  coordinates: number[];
}

@Schema({
  timestamps: true,
})
export class Restaurant extends Document {
  @Prop({
    type: {
      en: { type: String, required: true, trim: true },
      ar: { type: String, required: true, trim: true },
    },
    required: true,
    _id: false,
  })
  name: { en: string; ar: string };

  @Prop({
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  })
  slug: string;

  @Prop({
    type: [String],
    required: true,
    validate: {
      validator: (v: string[]) => v.length >= 1 && v.length <= 3,
      message: 'Restaurant must have between 1 and 3 cuisines',
    },
  })
  cuisines: string[];

  @Prop({ required: true })
  phoneNumber: string;

  @Prop({ required: true })
  city: string;

  @Prop({ required: true, type: GeoLocation })
  location: GeoLocation;
}

const RestaurantShema = SchemaFactory.createForClass(Restaurant);

RestaurantShema.index({ location: '2dsphere' });

export { RestaurantShema };

export const RestaurantModel = { name: 'Restaurant', schema: RestaurantShema };
