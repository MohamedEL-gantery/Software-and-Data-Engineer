import { GetRecommendationsRequestDto } from '../dtos/restaurant.recommendation.request.dto';
import { UserRestaurantFollow } from '../../../schemas/user_restaurant_follow.schemas';
import { ApiResponse } from '../../../common/interfaces/api-response.interface';
import { Restaurant } from '../../../schemas/restaurants.schema';
import { User } from '../../../schemas/user.schemas';
import { InjectModel } from '@nestjs/mongoose';
import { Injectable } from '@nestjs/common';
import { Model, Types } from 'mongoose';
import {
  errorResponse,
  successResponse,
} from '../../../common/helpers/api-response.helper';
import {
  IRecommendationResponse,
  IRecommendationService,
} from '../interfaces/recommendation.interface';

@Injectable()
export class RecommendationService implements IRecommendationService {
  constructor(
    @InjectModel(User.name)
    private readonly userModel: Model<User>,
    @InjectModel(UserRestaurantFollow.name)
    private readonly followModel: Model<UserRestaurantFollow>,
    @InjectModel(Restaurant.name)
    private readonly restaurantModel: Model<Restaurant>,
  ) {}

  async getRestaurantRecommendations(
    getRecommendationsDto: GetRecommendationsRequestDto,
  ): Promise<ApiResponse<IRecommendationResponse>> {
    const { userId } = getRecommendationsDto;
    const userObjectId = new Types.ObjectId(userId);

    const user = await this.userModel.findById(userObjectId).exec();

    if (!user) {
      return errorResponse(`User with ID "${userId}" not found`, 404);
    }

    const cuisines = user.favoriteCuisines ?? [];

    // Step 1: users who share at least one favorite cuisine
    const similarUsers = await this.userModel.aggregate<User>([
      {
        $match: {
          _id: { $ne: userObjectId },
          favoriteCuisines: { $in: cuisines },
        },
      },
    ]);

    if (similarUsers.length === 0) {
      return successResponse(
        { similarUsers: [], recommendedRestaurants: [] },
        200,
      );
    }

    const similarUserIdStrings = similarUsers.map((similarUser) =>
      similarUser._id.toString(),
    );

    const restaurantsCollection =
      this.restaurantModel.collection.collectionName;

    // Step 2: unique restaurants followed by those users
    const recommendedRestaurants = await this.followModel.aggregate<Restaurant>(
      [
        {
          $match: {
            $expr: {
              $in: [{ $toString: '$userId' }, similarUserIdStrings],
            },
          },
        },
        { $group: { _id: '$restaurantId' } },
        {
          $lookup: {
            from: restaurantsCollection,
            let: { restaurantId: '$_id' },
            pipeline: [
              {
                $match: {
                  $expr: {
                    $eq: [
                      '$_id',
                      { $toObjectId: { $toString: '$$restaurantId' } },
                    ],
                  },
                },
              },
            ],
            as: 'restaurant',
          },
        },
        { $unwind: '$restaurant' },
        { $replaceRoot: { newRoot: '$restaurant' } },
      ],
    );

    // Step 3: return both lists
    return successResponse({ similarUsers, recommendedRestaurants }, 200);
  }
}
