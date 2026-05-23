import { ApiResponse } from '../../../common/interfaces/api-response.interface';
import { CreateUserRequestDto } from '../dtos/create-user-request.dto';
import { UpdateUserRequestDto } from '../dtos/update-user-request.dto';
import { User } from '../../../schemas/user.schemas';

export interface IUserService {
  create(createUserDto: CreateUserRequestDto): Promise<ApiResponse<User>>;

  findAll(): Promise<ApiResponse<User[]>>;

  findOne(id: string): Promise<ApiResponse<User>>;

  update(
    id: string,
    updateUserDto: UpdateUserRequestDto,
  ): Promise<ApiResponse<User>>;

  remove(id: string): Promise<ApiResponse<{ message: string }>>;
}
