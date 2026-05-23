import { IsArray, IsEmail, IsOptional, IsString } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateUserRequestDto {
  @ApiPropertyOptional({ example: 'Ahmed Mohamed' })
  @IsOptional()
  @IsString()
  fullName?: string;

  @ApiPropertyOptional({ example: 'ahmed@example.com' })
  @IsOptional()
  @IsEmail()
  email?: string;

  @ApiPropertyOptional({ example: ['Asian', 'Fried'] })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  favoriteCuisines?: string[];
}
