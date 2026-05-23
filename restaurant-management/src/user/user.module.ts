import { UserController } from './v1/controllers/user.controller';
import { UserService } from './v1/services/user.service';
import { userModel } from '../schemas/user.schemas';
import { MongooseModule } from '@nestjs/mongoose';
import { Module } from '@nestjs/common';

@Module({
  imports: [MongooseModule.forFeature([userModel])],
  controllers: [UserController],
  providers: [UserService],
  exports: [UserService],
})
export class UserModule {}
