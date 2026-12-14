import { Module } from '@nestjs/common';
import { AdminSiteModule } from '../../admin/modules/admin-site-module';
import { AdminPagesSiteController } from '../controllers/admin-pages-site-controller';
import { PagesSiteController } from '../controllers/pages-site-controller';
import { PagesRepository } from '../repositories/pages-repository';
import { PagesSiteService } from '../services/pages-site-service';

@Module({
  imports: [AdminSiteModule],
  controllers: [PagesSiteController, AdminPagesSiteController],
  providers: [PagesSiteService, PagesRepository],
})
export class PagesSiteModule {}
