import { Controller, Get, Param } from '@nestjs/common';
import { PageLayoutDto, PageSlugParamDto } from '../dto/pages-site-dto';
import { PagesSiteService } from '../services/pages-site-service';

@Controller('pages')
export class PagesSiteController {
  constructor(private readonly pages: PagesSiteService) {}

  @Get(':slug')
  find(@Param() { slug }: PageSlugParamDto): Promise<PageLayoutDto | null> {
    return this.pages.find(slug);
  }
}
