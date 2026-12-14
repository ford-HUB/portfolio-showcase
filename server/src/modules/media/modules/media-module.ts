import { Module } from '@nestjs/common';
import { MediaSiteModule } from './media-site-module';

@Module({
  imports: [MediaSiteModule],
})
export class MediaModule {}
