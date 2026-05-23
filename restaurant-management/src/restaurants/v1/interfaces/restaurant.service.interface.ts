import { ApiResponse } from '../../../common/interfaces/api-response.interface';
import { CreateRestaurantDto } from '../dtos/create-restaurant.request.dto';
import { UpdateRestaurantDto } from '../dtos/update-restuarant.request.dto';
import { Restaurant } from '../../../schemas/restaurants.schema';

export interface IRestaurantService {
  create(
    createRestaurantDto: CreateRestaurantDto,
  ): Promise<ApiResponse<Restaurant>>;

  findAll(cuisine?: string): Promise<ApiResponse<Restaurant[]>>;

  findOneById(id: string): Promise<ApiResponse<Restaurant>>;

  findOneBySlug(slug: string): Promise<ApiResponse<Restaurant>>;

  update(
    id: string,
    updateRestaurantDto: UpdateRestaurantDto,
  ): Promise<ApiResponse<Restaurant>>;

  remove(id: string): Promise<ApiResponse<{ message: string }>>;

  findNearbyRestaurants(
    longitude: number,
    latitude: number,
  ): Promise<ApiResponse<Restaurant[]>>;
}
