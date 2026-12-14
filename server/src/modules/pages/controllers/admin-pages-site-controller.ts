import {
  Body,
  Controller,
  Delete,
  HttpCode,
  HttpStatus,
  Param,
  Put,
  UseGuards,
} from '@nestjs/common';
import { ResponseMessage } from '../../../shared/decorators/response-message-decorator';
import { AdminSessionGuard } from '../../admin/guards/admin-session-guard';
import {
  PageDocumentDto,
  PageLayoutDto,
  PageSlugParamDto,
} from '../dto/pages-site-dto';
import { PagesSiteService } from '../services/pages-site-service';

@Controller('admin/pages')
@UseGuards(AdminSessionGuard)
export class AdminPagesSiteController {
  constructor(private readonly pages: PagesSiteService) {}

  @Put(':slug')
  @ResponseMessage('Page saved')
  save(
    @Param() { slug }: PageSlugParamDto,
    @Body() document: PageDocumentDto,
  ): Promise<PageLayoutDto> {
    return this.pages.save(slug, document);
  }

  @Delete(':slug')
  @HttpCode(HttpStatus.OK)
  @ResponseMessage('Page reset to its defaults')
  async reset(@Param() { slug }: PageSlugParamDto): Promise<null> {
    await this.pages.reset(slug);
    return null;
  }
}
