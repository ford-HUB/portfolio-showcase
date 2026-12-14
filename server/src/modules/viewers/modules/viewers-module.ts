import { Module } from '@nestjs/common';
import { ViewersSiteModule } from './viewers-site-module';

@Module({
  imports: [ViewersSiteModule],
})
export class ViewersModule {}
