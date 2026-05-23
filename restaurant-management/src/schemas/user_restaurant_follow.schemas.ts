import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema({
  timestamps: true,
  toJSON: {
    virtuals: true,
  },
  toObject: {
    virtuals: true,
  },
})
export class UserRestaurantFollow extends Document {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  userId: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Restaurant', required: true })
  restaurantId: Types.ObjectId;
}

const UserRestaurantFollowSchema =
  SchemaFactory.createForClass(UserRestaurantFollow);

UserRestaurantFollowSchema.index(
  { userId: 1, restaurantId: 1 },
  { unique: true },
);

UserRestaurantFollowSchema.virtual('user', {
  ref: 'User',
  foreignField: '_id',
  localField: 'userId',
});

UserRestaurantFollowSchema.virtual('restaurant', {
  ref: 'Restaurant',
  foreignField: '_id',
  localField: 'restaurantId',
});

export { UserRestaurantFollowSchema };

export const userRestautantFollowModel = {
  name: 'UserRestaurantFollow',
  schema: UserRestaurantFollowSchema,
};
