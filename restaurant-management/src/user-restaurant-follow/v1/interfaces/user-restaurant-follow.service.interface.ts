import { UserRestaurantFollow } from '../../../schemas/user_restaurant_follow.schemas';
import { ApiResponse } from '../../../common/interfaces/api-response.interface';
import { FollowRequestDto } from '../dtos/follow.request.dto';
import { GetFollowDto } from '../dtos/Getfollow.request';

export interface IFollowService {
  followRestaurant(
    followRequestDto: FollowRequestDto,
  ): Promise<ApiResponse<UserRestaurantFollow>>;

  unfollowRestaurant(
    followRequestDto: FollowRequestDto,
  ): Promise<ApiResponse<{ message: string }>>;

  getUserFollowing(
    getFollowDto: GetFollowDto,
  ): Promise<ApiResponse<UserRestaurantFollow[]>>;

  getRestaurantFollowers(
    getFollowDto: GetFollowDto,
  ): Promise<ApiResponse<UserRestaurantFollow[]>>;
}
