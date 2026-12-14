import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { HealthController } from './health-controller';
import { PrismaModule } from './infrastructures/prisma/prisma-module';
import { AdminModule } from './modules/admin/modules/admin-module';
import { MediaModule } from './modules/media/modules/media-module';
import { PagesModule } from './modules/pages/modules/pages-module';
import { ViewersModule } from './modules/viewers/modules/viewers-module';
import { validateEnv } from './shared/config/validate-env';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, validate: validateEnv }),
    PrismaModule,
    ViewersModule,
    AdminModule,
    PagesModule,
    MediaModule,
  ],
  controllers: [HealthController],
})
export class AppModule {}
