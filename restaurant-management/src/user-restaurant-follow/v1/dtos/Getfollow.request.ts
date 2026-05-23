import { IsMongoId, IsOptional } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class GetFollowDto {
  @ApiPropertyOptional({
    example: '507f1f77bcf86cd799439011',
    description: 'Required for listing restaurants a user follows',
  })
  @IsOptional()
  @IsMongoId()
  userId?: string;

  @ApiPropertyOptional({
    example: '507f1f77bcf86cd799439012',
    description: 'Required for listing users who follow a restaurant',
  })
  @IsOptional()
  @IsMongoId()
  restaurantId?: string;
}
