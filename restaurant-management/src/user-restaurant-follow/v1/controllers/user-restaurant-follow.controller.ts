import { UserRestaurantFollowService } from '../services/user-restaurant-follow.service';
import { FollowRequestDto } from '../dtos/follow.request.dto';
import { GetFollowDto } from '../dtos/Getfollow.request';
import type { Response } from 'express';
import {
  Body,
  Controller,
  Delete,
  Get,
  Post,
  Query,
  Res,
} from '@nestjs/common';
import {
  ApiCreatedResponse,
  ApiOkResponse,
  ApiOperation,
  ApiQuery,
  ApiTags,
} from '@nestjs/swagger';

@ApiTags('user-restaurant-follow')
@Controller('user-restaurant-follow')
export class UserRestaurantFollowController {
  constructor(private readonly followService: UserRestaurantFollowService) {}

  @Post()
  @ApiOperation({ summary: 'Follow a restaurant' })
  @ApiCreatedResponse({ description: 'Follow created successfully' })
  async follow(
    @Body() followRequestDto: FollowRequestDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const result = await this.followService.followRestaurant(followRequestDto);
    res.status(result.statusCode);
    return result;
  }

  @Delete()
  @ApiOperation({ summary: 'Unfollow a restaurant' })
  @ApiOkResponse({ description: 'Unfollowed successfully' })
  async unfollow(
    @Body() followRequestDto: FollowRequestDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const result =
      await this.followService.unfollowRestaurant(followRequestDto);
    res.status(result.statusCode);
    return result;
  }

  @Get('following')
  @ApiOperation({ summary: 'List restaurants a user follows' })
  @ApiQuery({
    name: 'userId',
    required: true,
    example: '507f1f77bcf86cd799439011',
  })
  @ApiOkResponse({ description: 'Restaurants the user follows' })
  async getUserFollowing(
    @Query() getFollowDto: GetFollowDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const result = await this.followService.getUserFollowing(getFollowDto);
    res.status(result.statusCode);
    return result;
  }

  @Get('followers')
  @ApiOperation({ summary: 'List users who follow a restaurant' })
  @ApiQuery({
    name: 'restaurantId',
    required: true,
    example: '507f1f77bcf86cd799439012',
  })
  @ApiOkResponse({ description: 'Users following the restaurant' })
  async getRestaurantFollowers(
    @Query() getFollowDto: GetFollowDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const result =
      await this.followService.getRestaurantFollowers(getFollowDto);
    res.status(result.statusCode);
    return result;
  }
}
