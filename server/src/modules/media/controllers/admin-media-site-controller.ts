import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { ResponseMessage } from '../../../shared/decorators/response-message-decorator';
import { AdminSessionGuard } from '../../admin/guards/admin-session-guard';
import { MediaAssetDto, UploadMediaDto } from '../dto/media-site-dto';
import { MediaSiteService } from '../services/media-site-service';

@Controller('admin/media')
@UseGuards(AdminSessionGuard)
export class AdminMediaSiteController {
  constructor(private readonly media: MediaSiteService) {}

  @Post()
  @ResponseMessage('Image uploaded')
  upload(@Body() body: UploadMediaDto): Promise<MediaAssetDto> {
    return this.media.upload(body);
  }
}
