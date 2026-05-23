import { CreateRestaurantDto } from '../dtos/create-restaurant.request.dto';
import { RestaurantsService } from '../services/restaurants.service';
import { FindNearbyQueryDto } from '../dtos/find-nearby-query.dto';
import type { Response } from 'express';
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Query,
  Res,
} from '@nestjs/common';
import {
  ApiCreatedResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiTags,
} from '@nestjs/swagger';

@ApiTags('restaurants')
@Controller('restaurants')
export class RestaurantsController {
  constructor(private readonly restaurantsService: RestaurantsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new restaurant' })
  @ApiCreatedResponse({ description: 'Restaurant created successfully' })
  async create(
    @Body() createRestaurantDto: CreateRestaurantDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const result = await this.restaurantsService.create(createRestaurantDto);
    res.status(result.statusCode);
    return result;
  }

  @Get()
  @ApiOperation({ summary: 'List all restaurants' })
  @ApiQuery({
    name: 'cuisine',
    required: false,
    example: 'Asian',
    description: 'Filter restaurants by cuisine (e.g. Asian, Burgers)',
  })
  @ApiOkResponse({ description: 'List of restaurants' })
  async findAll(
    @Query('cuisine') cuisine: string | undefined,
    @Res({ passthrough: true }) res: Response,
  ) {
    const result = await this.restaurantsService.findAll(cuisine);
    res.status(result.statusCode);
    return result;
  }

  @Get('nearby')
  @ApiOperation({
    summary: 'Find nearby restaurants within a 1KM radius',
  })
  @ApiOkResponse({ description: 'Restaurants within 1KM' })
  async findNearby(
    @Query() query: FindNearbyQueryDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const result = await this.restaurantsService.findNearbyRestaurants(
      query.longitude,
      query.latitude,
    );
    res.status(result.statusCode);
    return result;
  }

  @Get('by-slug/:slug')
  @ApiOperation({ summary: 'Get restaurant details by unique name (slug)' })
  @ApiParam({ name: 'slug', example: 'burger-house' })
  @ApiOkResponse({ description: 'Restaurant details' })
  async findBySlug(
    @Param('slug') slug: string,
    @Res({ passthrough: true }) res: Response,
  ) {
    const result = await this.restaurantsService.findOneBySlug(slug);
    res.status(result.statusCode);
    return result;
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get restaurant details by ID' })
  @ApiParam({
    name: 'id',
    example: '507f1f77bcf86cd799439011',
    description: 'MongoDB ObjectId',
  })
  @ApiOkResponse({ description: 'Restaurant details' })
  async findOne(
    @Param('id') id: string,
    @Res({ passthrough: true }) res: Response,
  ) {
    const result = await this.restaurantsService.findOneById(id);
    res.status(result.statusCode);
    return result;
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a restaurant by ID' })
  @ApiParam({
    name: 'id',
    example: '507f1f77bcf86cd799439011',
    description: 'MongoDB ObjectId',
  })
  @ApiOkResponse({ description: 'Restaurant deleted successfully' })
  async remove(
    @Param('id') id: string,
    @Res({ passthrough: true }) res: Response,
  ) {
    const result = await this.restaurantsService.remove(id);
    res.status(result.statusCode);
    return result;
  }
}
