import { Module } from '@nestjs/common';
import { AdminSiteModule } from '../../admin/modules/admin-site-module';
import { AdminMediaSiteController } from '../controllers/admin-media-site-controller';
import { MediaSiteController } from '../controllers/media-site-controller';
import { MediaRepository } from '../repositories/media-repository';
import { MediaSiteService } from '../services/media-site-service';

@Module({
  imports: [AdminSiteModule],
  controllers: [MediaSiteController, AdminMediaSiteController],
  providers: [MediaSiteService, MediaRepository],
})
export class MediaSiteModule {}
