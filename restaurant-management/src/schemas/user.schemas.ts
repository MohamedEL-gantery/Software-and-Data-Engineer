import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class User extends Document {
  @Prop({ type: String, minlength: 3, maxLength: 100, required: true })
  fullName: string;

  @Prop({ type: String, required: true, unique: true })
  email: string;

  @Prop({ type: [String] })
  favoriteCuisines: string[];
}

const UserSchema = SchemaFactory.createForClass(User);

export { UserSchema };

export const userModel = { name: 'User', schema: UserSchema };
