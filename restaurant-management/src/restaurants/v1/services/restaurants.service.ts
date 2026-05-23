import { ApiResponse } from '../../../common/interfaces/api-response.interface';
import { IRestaurantService } from '../interfaces/restaurant.service.interface';
import { CreateRestaurantDto } from '../dtos/create-restaurant.request.dto';
import { UpdateRestaurantDto } from '../dtos/update-restuarant.request.dto';
import { Restaurant } from '../../../schemas/restaurants.schema';
import { InjectModel } from '@nestjs/mongoose';
import { Injectable } from '@nestjs/common';
import { Model, Types } from 'mongoose';
import {
  errorResponse,
  successResponse,
} from '../../../common/helpers/api-response.helper';

const NEARBY_RADIUS_METERS = 1000;

@Injectable()
export class RestaurantsService implements IRestaurantService {
  constructor(
    @InjectModel(Restaurant.name)
    private readonly restaurantModel: Model<Restaurant>,
  ) {}

  async create(
    createRestaurantDto: CreateRestaurantDto,
  ): Promise<ApiResponse<Restaurant>> {
    const slug = createRestaurantDto.slug.toLowerCase().trim();

    const existingRestaurant = await this.restaurantModel
      .findOne({ slug })
      .exec();

    if (existingRestaurant) {
      return errorResponse(
        'A restaurant with this unique name (slug) already exists',
        409,
      );
    }

    const restaurant = await this.restaurantModel.create({
      ...createRestaurantDto,
      slug,
      location: {
        type: 'Point',
        coordinates: createRestaurantDto.location.coordinates,
      },
    });

    return successResponse(restaurant, 201);
  }

  async findAll(cuisine?: string): Promise<ApiResponse<Restaurant[]>> {
    const filter = cuisine ? { cuisines: { $in: [cuisine] } } : {};

    const restaurants = await this.restaurantModel.find(filter).exec();

    return successResponse(restaurants, 200);
  }

  async findOneById(id: string): Promise<ApiResponse<Restaurant>> {
    if (!Types.ObjectId.isValid(id)) {
      return errorResponse('Invalid restaurant ID', 400);
    }

    const restaurant = await this.restaurantModel.findById(id).exec();

    if (!restaurant) {
      return errorResponse(`Restaurant with ID "${id}" not found`, 404);
    }

    return successResponse(restaurant, 200);
  }

  async findOneBySlug(slug: string): Promise<ApiResponse<Restaurant>> {
    const restaurant = await this.restaurantModel
      .findOne({ slug: slug.toLowerCase().trim() })
      .exec();

    if (!restaurant) {
      return errorResponse(
        `Restaurant with unique name "${slug}" not found`,
        404,
      );
    }

    return successResponse(restaurant, 200);
  }

  async update(
    id: string,
    updateRestaurantDto: UpdateRestaurantDto,
  ): Promise<ApiResponse<Restaurant>> {
    if (!Types.ObjectId.isValid(id)) {
      return errorResponse('Invalid restaurant ID', 400);
    }

    const updatePayload = { ...updateRestaurantDto };

    if (updatePayload.slug) {
      const slug = updatePayload.slug.toLowerCase().trim();
      const duplicateSlug = await this.restaurantModel
        .findOne({ slug, _id: { $ne: id } })
        .exec();

      if (duplicateSlug) {
        return errorResponse(
          'A restaurant with this unique name (slug) already exists',
          409,
        );
      }

      updatePayload.slug = slug;
    }

    if (updatePayload.location) {
      updatePayload.location = {
        type: 'Point',
        coordinates: updatePayload.location.coordinates,
      };
    }

    const restaurant = await this.restaurantModel
      .findByIdAndUpdate(id, updatePayload, {
        new: true,
        runValidators: true,
      })
      .exec();

    if (!restaurant) {
      return errorResponse(`Restaurant with ID "${id}" not found`, 404);
    }

    return successResponse(restaurant, 200);
  }

  async remove(id: string): Promise<ApiResponse<{ message: string }>> {
    if (!Types.ObjectId.isValid(id)) {
      return errorResponse('Invalid restaurant ID', 400);
    }

    const restaurant = await this.restaurantModel.findByIdAndDelete(id).exec();

    if (!restaurant) {
      return errorResponse(`Restaurant with ID "${id}" not found`, 404);
    }

    return successResponse({ message: 'Restaurant deleted successfully' }, 204);
  }

  async findNearbyRestaurants(
    longitude: number,
    latitude: number,
  ): Promise<ApiResponse<Restaurant[]>> {
    const restaurants = await this.restaurantModel
      .find({
        location: {
          $near: {
            $geometry: {
              type: 'Point',
              coordinates: [longitude, latitude],
            },
            $maxDistance: NEARBY_RADIUS_METERS,
          },
        },
      })
      .exec();

    return successResponse(restaurants, 200);
  }
}
