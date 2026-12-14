import { Module } from '@nestjs/common';
import { AdminSiteModule } from './admin-site-module';

@Module({
  imports: [AdminSiteModule],
})
export class AdminModule {}
