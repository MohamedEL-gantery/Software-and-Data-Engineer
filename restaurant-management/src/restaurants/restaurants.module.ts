import { RestaurantsController } from './v1/controllers/restaurants.controller';
import { RestaurantsService } from './v1/services/restaurants.service';
import { RestaurantModel } from '../schemas/restaurants.schema';
import { MongooseModule } from '@nestjs/mongoose';
import { Module } from '@nestjs/common';

@Module({
  imports: [MongooseModule.forFeature([RestaurantModel])],
  controllers: [RestaurantsController],
  providers: [RestaurantsService],
  exports: [RestaurantsService],
})
export class RestaurantsModule {}
