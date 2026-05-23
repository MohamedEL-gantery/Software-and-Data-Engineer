import { Type } from 'class-transformer';
import {
  IsArray,
  IsString,
  ArrayMinSize,
  ArrayMaxSize,
  IsNumber,
  IsOptional,
} from 'class-validator';

class RestaurantNameDto {
  @IsOptional()
  @IsString()
  en: string;

  @IsOptional()
  @IsString()
  ar: string;
}

class GeoLocationDto {
  @IsOptional()
  @IsString()
  type: string;

  @IsOptional()
  @IsArray()
  @ArrayMinSize(2)
  @ArrayMaxSize(2)
  @IsNumber({}, { each: true })
  coordinates: number[];
}

export class UpdateRestaurantDto {
  @IsOptional()
  @Type(() => RestaurantNameDto)
  name: RestaurantNameDto;

  @IsOptional()
  @IsString()
  slug: string;

  @IsOptional()
  @IsArray()
  @ArrayMinSize(1)
  @ArrayMaxSize(3)
  @IsString({ each: true })
  cuisines: string[];

  @IsOptional()
  @IsString()
  phoneNumber: string;

  @IsOptional()
  @IsString()
  city: string;

  @IsOptional()
  @Type(() => GeoLocationDto)
  location: GeoLocationDto;
}
