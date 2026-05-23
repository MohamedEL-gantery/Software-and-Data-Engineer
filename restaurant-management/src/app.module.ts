import { UserRestaurantFollowModule } from './user-restaurant-follow/user-restaurant-follow.module';
import { RecommendationModule } from './recommendation/recommendation.module';
import { RestaurantsModule } from './restaurants/restaurants.module';
import { UserModule } from './user/user.module';

import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { Module } from '@nestjs/common';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env.development',
    }),
    MongooseModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        uri: configService.get<string>('DATABASE_URI'),
      }),
    }),
    RestaurantsModule,
    UserModule,
    UserRestaurantFollowModule,
    RecommendationModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
