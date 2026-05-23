import { RecommendationController } from './v1/controllers/recommendation.controller';
import { userRestautantFollowModel } from '../schemas/user_restaurant_follow.schemas';
import { RecommendationService } from './v1/services/recommendation.service';
import { RestaurantModel } from '../schemas/restaurants.schema';
import { userModel } from '../schemas/user.schemas';
import { MongooseModule } from '@nestjs/mongoose';
import { Module } from '@nestjs/common';

@Module({
  imports: [
    MongooseModule.forFeature([
      userModel,
      userRestautantFollowModel,
      RestaurantModel,
    ]),
  ],
  controllers: [RecommendationController],
  providers: [RecommendationService],
})
export class RecommendationModule {}
