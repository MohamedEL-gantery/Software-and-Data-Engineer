import { UserRestaurantFollowController } from './v1/controllers/user-restaurant-follow.controller';
import { UserRestaurantFollowService } from './v1/services/user-restaurant-follow.service';
import { userRestautantFollowModel } from '../schemas/user_restaurant_follow.schemas';
import { RestaurantModel } from '../schemas/restaurants.schema';
import { userModel } from '../schemas/user.schemas';
import { MongooseModule } from '@nestjs/mongoose';
import { Module } from '@nestjs/common';

@Module({
  imports: [
    MongooseModule.forFeature([
      userRestautantFollowModel,
      userModel,
      RestaurantModel,
    ]),
  ],
  controllers: [UserRestaurantFollowController],
  providers: [UserRestaurantFollowService],
  exports: [UserRestaurantFollowService],
})
export class UserRestaurantFollowModule {}
