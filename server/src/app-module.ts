import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { HealthController } from './health-controller';
import { PrismaModule } from './infrastructures/prisma/prisma-module';
import { ViewersModule } from './modules/viewers/modules/viewers-module';
import { validateEnv } from './shared/config/validate-env';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, validate: validateEnv }),
    PrismaModule,
    ViewersModule,
  ],
  controllers: [HealthController],
})
export class AppModule {}
