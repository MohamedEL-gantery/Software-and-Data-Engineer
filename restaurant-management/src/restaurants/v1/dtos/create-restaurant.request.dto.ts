import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  ArrayMaxSize,
  ArrayMinSize,
  IsArray,
  IsNotEmpty,
  IsNumber,
  IsString,
} from 'class-validator';

export class RestaurantNameDto {
  @ApiProperty({ example: 'Burger House', description: 'English name' })
  @IsString()
  @IsNotEmpty()
  en: string;

  @ApiProperty({ example: 'بيت البرجر', description: 'Arabic name' })
  @IsString()
  @IsNotEmpty()
  ar: string;
}

export class GeoLocationDto {
  @ApiProperty({ example: 'Point', enum: ['Point'] })
  @IsString()
  type: string;

  @ApiProperty({
    example: [31.2357, 30.0444],
    description: 'GeoJSON coordinates: [longitude, latitude]',
    minItems: 2,
    maxItems: 2,
  })
  @IsArray()
  @ArrayMinSize(2)
  @ArrayMaxSize(2)
  @IsNumber({}, { each: true })
  coordinates: number[];
}

export class CreateRestaurantDto {
  @ApiProperty({ type: RestaurantNameDto })
  @Type(() => RestaurantNameDto)
  name: RestaurantNameDto;

  @ApiProperty({
    example: 'burger-house',
    description: 'Unique restaurant slug',
  })
  @IsString()
  @IsNotEmpty()
  slug: string;

  @ApiProperty({
    example: ['Burgers', 'Fried'],
    description: 'Between 1 and 3 cuisines',
    minItems: 1,
    maxItems: 3,
  })
  @IsArray()
  @ArrayMinSize(1)
  @ArrayMaxSize(3)
  @IsString({ each: true })
  cuisines: string[];

  @ApiProperty({ example: '+201234567890' })
  @IsString()
  @IsNotEmpty()
  phoneNumber: string;

  @ApiProperty({ example: 'Cairo' })
  @IsString()
  @IsNotEmpty()
  city: string;

  @ApiProperty({ type: GeoLocationDto })
  @Type(() => GeoLocationDto)
  location: GeoLocationDto;
}
