import { GetRecommendationsRequestDto } from '../dtos/restaurant.recommendation.request.dto';
import { RecommendationService } from '../services/recommendation.service';
import { Controller, Get, Query, Res } from '@nestjs/common';
import type { Response } from 'express';
import {
  ApiOkResponse,
  ApiOperation,
  ApiQuery,
  ApiTags,
} from '@nestjs/swagger';

@ApiTags('recommendation')
@Controller('recommendation')
export class RecommendationController {
  constructor(private readonly recommendationService: RecommendationService) {}

  @Get('restaurants')
  @ApiOperation({
    summary: 'Get restaurant recommendations for a user',
    description:
      'Finds users with shared favorite cuisines, then returns restaurants those users follow.',
  })
  @ApiQuery({
    name: 'userId',
    required: true,
    example: '507f1f77bcf86cd799439011',
  })
  @ApiOkResponse({ description: 'Similar users and recommended restaurants' })
  async getRestaurantRecommendations(
    @Query() getRecommendationsDto: GetRecommendationsRequestDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const result =
      await this.recommendationService.getRestaurantRecommendations(
        getRecommendationsDto,
      );
    res.status(result.statusCode);
    return result;
  }
}
