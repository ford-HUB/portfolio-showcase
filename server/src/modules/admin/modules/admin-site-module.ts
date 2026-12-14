import { Module } from '@nestjs/common';
import { AdminSiteController } from '../controllers/admin-site-controller';
import { AdminSessionGuard } from '../guards/admin-session-guard';
import { AdminRepository } from '../repositories/admin-repository';
import { AdminSiteService } from '../services/admin-site-service';

@Module({
  controllers: [AdminSiteController],
  providers: [AdminSiteService, AdminRepository, AdminSessionGuard],
  exports: [AdminSiteService, AdminSessionGuard],
})
export class AdminSiteModule {}
