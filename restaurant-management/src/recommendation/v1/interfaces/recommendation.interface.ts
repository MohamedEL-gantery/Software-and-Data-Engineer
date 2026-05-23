import { GetRecommendationsRequestDto } from '../dtos/restaurant.recommendation.request.dto';
import { ApiResponse } from '../../../common/interfaces/api-response.interface';
import { Restaurant } from '../../../schemas/restaurants.schema';
import { User } from '../../../schemas/user.schemas';

export interface IRecommendationResponse {
  similarUsers: User[];
  recommendedRestaurants: Restaurant[];
}

export interface IRecommendationService {
  getRestaurantRecommendations(
    getRecommendationsDto: GetRecommendationsRequestDto,
  ): Promise<ApiResponse<IRecommendationResponse>>;
}
