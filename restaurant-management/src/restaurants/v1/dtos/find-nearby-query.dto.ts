import { ApiProperty } from '@nestjs/swagger';
import { IsNumber } from 'class-validator';
import { Type } from 'class-transformer';

export class FindNearbyQueryDto {
  @ApiProperty({ example: 31.2357, description: 'Longitude' })
  @Type(() => Number)
  @IsNumber()
  longitude: number;

  @ApiProperty({ example: 30.0444, description: 'Latitude' })
  @Type(() => Number)
  @IsNumber()
  latitude: number;
}
