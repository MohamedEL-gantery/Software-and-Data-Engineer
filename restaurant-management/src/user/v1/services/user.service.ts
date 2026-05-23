import { ApiResponse } from '../../../common/interfaces/api-response.interface';
import { CreateUserRequestDto } from '../dtos/create-user-request.dto';
import { UpdateUserRequestDto } from '../dtos/update-user-request.dto';
import { IUserService } from '../interfaces/user.service.interface';
import { User } from '../../../schemas/user.schemas';
import { InjectModel } from '@nestjs/mongoose';
import { Injectable } from '@nestjs/common';
import { Model, Types } from 'mongoose';
import {
  errorResponse,
  successResponse,
} from '../../../common/helpers/api-response.helper';

@Injectable()
export class UserService implements IUserService {
  constructor(
    @InjectModel(User.name)
    private readonly userModel: Model<User>,
  ) {}

  async create(
    createUserDto: CreateUserRequestDto,
  ): Promise<ApiResponse<User>> {
    const email = createUserDto.email.toLowerCase().trim();

    const existingUser = await this.userModel.findOne({ email }).exec();

    if (existingUser) {
      return errorResponse('A user with this email already exists', 409);
    }

    const user = await this.userModel.create({
      ...createUserDto,
      email,
    });

    return successResponse(user, 201);
  }

  async findAll(): Promise<ApiResponse<User[]>> {
    const users = await this.userModel.find().exec();

    return successResponse(users, 200);
  }

  async findOne(id: string): Promise<ApiResponse<User>> {
    if (!Types.ObjectId.isValid(id)) {
      return errorResponse('Invalid user ID', 400);
    }

    const user = await this.userModel.findById(id).exec();

    if (!user) {
      return errorResponse(`User with ID "${id}" not found`, 404);
    }

    return successResponse(user, 200);
  }

  async update(
    id: string,
    updateUserDto: UpdateUserRequestDto,
  ): Promise<ApiResponse<User>> {
    if (!Types.ObjectId.isValid(id)) {
      return errorResponse('Invalid user ID', 400);
    }

    const updatePayload = { ...updateUserDto };

    if (updatePayload.email) {
      const email = updatePayload.email.toLowerCase().trim();
      const duplicateEmail = await this.userModel
        .findOne({ email, _id: { $ne: id } })
        .exec();

      if (duplicateEmail) {
        return errorResponse('A user with this email already exists', 409);
      }

      updatePayload.email = email;
    }

    const user = await this.userModel
      .findByIdAndUpdate(id, updatePayload, {
        new: true,
        runValidators: true,
      })
      .exec();

    if (!user) {
      return errorResponse(`User with ID "${id}" not found`, 404);
    }

    return successResponse(user, 200);
  }

  async remove(id: string): Promise<ApiResponse<{ message: string }>> {
    if (!Types.ObjectId.isValid(id)) {
      return errorResponse('Invalid user ID', 400);
    }

    const user = await this.userModel.findByIdAndDelete(id).exec();

    if (!user) {
      return errorResponse(`User with ID "${id}" not found`, 404);
    }

    return successResponse({ message: 'User deleted successfully' }, 204);
  }
}
