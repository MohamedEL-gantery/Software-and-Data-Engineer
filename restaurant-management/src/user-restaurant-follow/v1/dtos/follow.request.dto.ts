import { IsMongoId, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class FollowRequestDto {
  @ApiProperty({
    example: '507f1f77bcf86cd799439011',
    description: 'User MongoDB ObjectId',
  })
  @IsNotEmpty()
  @IsMongoId()
  userId: string;

  @ApiProperty({
    example: '507f1f77bcf86cd799439012',
    description: 'Restaurant MongoDB ObjectId',
  })
  @IsNotEmpty()
  @IsMongoId()
  restaurantId: string;
}
