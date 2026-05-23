import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  ArrayMinSize,
  IsArray,
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
} from 'class-validator';

export class CreateUserRequestDto {
  @ApiProperty({ example: 'Ahmed mohamed', minLength: 3, maxLength: 100 })
  @IsNotEmpty()
  @IsString()
  fullName: string;

  @ApiProperty({ example: 'ahmed@example.com' })
  @IsNotEmpty()
  @IsEmail()
  email: string;

  @ApiPropertyOptional({
    example: ['Asian', 'Burgers'],
    description: 'Optional favorite cuisines',
  })
  @IsOptional()
  @IsArray()
  @ArrayMinSize(1)
  @IsString({ each: true })
  favoriteCuisines?: string[];
}
