import { Controller, Get, Header, Param, StreamableFile } from '@nestjs/common';
import { MediaIdParamDto } from '../dto/media-site-dto';
import { MediaSiteService } from '../services/media-site-service';

@Controller('media')
export class MediaSiteController {
  constructor(private readonly media: MediaSiteService) {}

  /** Uploads are never changed in place (a replacement gets a new id), so they cache forever. */
  @Get(':id')
  @Header('Cache-Control', 'public, max-age=31536000, immutable')
  @Header('X-Content-Type-Options', 'nosniff')
  @Header('Content-Security-Policy', "default-src 'none'")
  async find(@Param() { id }: MediaIdParamDto): Promise<StreamableFile> {
    const { contentType, bytes } = await this.media.find(id);
    return new StreamableFile(bytes, {
      type: contentType,
      length: bytes.length,
      disposition: 'inline',
    });
  }
}
