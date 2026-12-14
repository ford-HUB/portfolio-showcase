import { Module } from '@nestjs/common';
import { PagesSiteModule } from './pages-site-module';

@Module({
  imports: [PagesSiteModule],
})
export class PagesModule {}
