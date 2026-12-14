import { Module } from '@nestjs/common';
import { ViewersSiteController } from '../controllers/viewers-site-controller';
import { ViewersRepository } from '../repositories/viewers-repository';
import { ViewersSiteService } from '../services/viewers-site-service';

@Module({
  controllers: [ViewersSiteController],
  providers: [ViewersSiteService, ViewersRepository],
})
export class ViewersSiteModule {}
