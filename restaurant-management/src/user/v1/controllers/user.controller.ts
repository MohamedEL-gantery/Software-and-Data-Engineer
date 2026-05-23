import { CreateUserRequestDto } from '../dtos/create-user-request.dto';
import { UpdateUserRequestDto } from '../dtos/update-user-request.dto';
import { UserService } from '../services/user.service';
import type { Response } from 'express';
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Res,
} from '@nestjs/common';
import {
  ApiCreatedResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiTags,
} from '@nestjs/swagger';

@ApiTags('users')
@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new user' })
  @ApiCreatedResponse({ description: 'User created successfully' })
  async create(
    @Body() createUserDto: CreateUserRequestDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const result = await this.userService.create(createUserDto);
    res.status(result.statusCode);
    return result;
  }

  @Get()
  @ApiOperation({ summary: 'List all users' })
  @ApiOkResponse({ description: 'List of users' })
  async findAll(@Res({ passthrough: true }) res: Response) {
    const result = await this.userService.findAll();
    res.status(result.statusCode);
    return result;
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get user details by ID' })
  @ApiParam({
    name: 'id',
    example: '507f1f77bcf86cd799439011',
    description: 'MongoDB ObjectId',
  })
  @ApiOkResponse({ description: 'User details' })
  async findOne(
    @Param('id') id: string,
    @Res({ passthrough: true }) res: Response,
  ) {
    const result = await this.userService.findOne(id);
    res.status(result.statusCode);
    return result;
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a user by ID' })
  @ApiParam({
    name: 'id',
    example: '507f1f77bcf86cd799439011',
    description: 'MongoDB ObjectId',
  })
  @ApiOkResponse({ description: 'User updated successfully' })
  async update(
    @Param('id') id: string,
    @Body() updateUserDto: UpdateUserRequestDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const result = await this.userService.update(id, updateUserDto);
    res.status(result.statusCode);
    return result;
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a user by ID' })
  @ApiParam({
    name: 'id',
    example: '507f1f77bcf86cd799439011',
    description: 'MongoDB ObjectId',
  })
  @ApiOkResponse({ description: 'User deleted successfully' })
  async remove(
    @Param('id') id: string,
    @Res({ passthrough: true }) res: Response,
  ) {
    const result = await this.userService.remove(id);
    res.status(result.statusCode);
    return result;
  }
}
