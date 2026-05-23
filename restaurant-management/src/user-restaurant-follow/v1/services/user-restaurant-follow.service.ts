import { IFollowService } from '../interfaces/user-restaurant-follow.service.interface';
import { UserRestaurantFollow } from '../../../schemas/user_restaurant_follow.schemas';
import { ApiResponse } from '../../../common/interfaces/api-response.interface';
import { Restaurant } from '../../../schemas/restaurants.schema';
import { FollowRequestDto } from '../dtos/follow.request.dto';
import { GetFollowDto } from '../dtos/Getfollow.request';
import { User } from '../../../schemas/user.schemas';
import { InjectModel } from '@nestjs/mongoose';
import { Injectable } from '@nestjs/common';
import { Model, Types } from 'mongoose';
import {
  errorResponse,
  successResponse,
} from '../../../common/helpers/api-response.helper';

@Injectable()
export class UserRestaurantFollowService implements IFollowService {
  constructor(
    @InjectModel(UserRestaurantFollow.name)
    private readonly followModel: Model<UserRestaurantFollow>,
    @InjectModel(User.name)
    private readonly userModel: Model<User>,
    @InjectModel(Restaurant.name)
    private readonly restaurantModel: Model<Restaurant>,
  ) {}

  async followRestaurant(
    followRequestDto: FollowRequestDto,
  ): Promise<ApiResponse<UserRestaurantFollow>> {
    const { userId, restaurantId } = followRequestDto;
    const userObjectId = new Types.ObjectId(userId);
    const restaurantObjectId = new Types.ObjectId(restaurantId);

    const user = await this.userModel.findById(userObjectId).exec();

    if (!user) {
      return errorResponse(`User with ID "${userId}" not found`, 404);
    }

    const restaurant = await this.restaurantModel
      .findById(restaurantObjectId)
      .exec();

    if (!restaurant) {
      return errorResponse(
        `Restaurant with ID "${restaurantId}" not found`,
        404,
      );
    }

    const existingFollow = await this.followModel
      .findOne({ userId: userObjectId, restaurantId: restaurantObjectId })
      .exec();

    if (existingFollow) {
      return errorResponse('User is already following this restaurant', 409);
    }

    const follow = await this.followModel.create({
      userId: userObjectId,
      restaurantId: restaurantObjectId,
    });

    return successResponse(follow, 201);
  }

  async unfollowRestaurant(
    followRequestDto: FollowRequestDto,
  ): Promise<ApiResponse<{ message: string }>> {
    const { userId, restaurantId } = followRequestDto;

    const follow = await this.followModel
      .findOneAndDelete({
        userId: new Types.ObjectId(userId),
        restaurantId: new Types.ObjectId(restaurantId),
      })
      .exec();

    if (!follow) {
      return errorResponse('Follow relationship not found', 404);
    }

    return successResponse(
      { message: 'Unfollowed restaurant successfully' },
      200,
    );
  }

  async getUserFollowing(
    getFollowDto: GetFollowDto,
  ): Promise<ApiResponse<UserRestaurantFollow[]>> {
    const { userId } = getFollowDto;

    if (!userId) {
      return errorResponse('userId query parameter is required', 400);
    }

    const user = await this.userModel.findById(userId).exec();

    if (!user) {
      return errorResponse(`User with ID "${userId}" not found`, 404);
    }

    const following = await this.followModel
      .find({ userId })
      .populate('restaurant')
      .exec();

    return successResponse(following, 200);
  }

  async getRestaurantFollowers(
    getFollowDto: GetFollowDto,
  ): Promise<ApiResponse<UserRestaurantFollow[]>> {
    const { restaurantId } = getFollowDto;

    if (!restaurantId) {
      return errorResponse('restaurantId query parameter is required', 400);
    }

    const restaurant = await this.restaurantModel.findById(restaurantId).exec();

    if (!restaurant) {
      return errorResponse(
        `Restaurant with ID "${restaurantId}" not found`,
        404,
      );
    }

    const followers = await this.followModel
      .find({ restaurantId })
      .populate('user')
      .exec();

    return successResponse(followers, 200);
  }
}
