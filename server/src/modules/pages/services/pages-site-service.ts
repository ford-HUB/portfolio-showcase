import { Injectable } from '@nestjs/common';
import { instanceToPlain } from 'class-transformer';
import { Prisma } from '../../../infrastructures/prisma/generated/client';
import { toDto } from '../../../shared/utils/to-dto';
import type { PageSlug } from '../constants/page-constants';
import { PageDocumentDto, PageLayoutDto } from '../dto/pages-site-dto';
import { PagesRepository } from '../repositories/pages-repository';

@Injectable()
export class PagesSiteService {
  constructor(private readonly pages: PagesRepository) {}

  /** Null when the page has never been saved and the site uses its defaults. */
  async find(slug: PageSlug): Promise<PageLayoutDto | null> {
    const layout = await this.pages.findBySlug(slug);
    return layout ? toDto(PageLayoutDto, layout) : null;
  }

  async save(
    slug: PageSlug,
    document: PageDocumentDto,
  ): Promise<PageLayoutDto> {
    const plain = instanceToPlain(document) as Prisma.InputJsonObject;
    return toDto(PageLayoutDto, await this.pages.upsert(slug, plain));
  }

  reset(slug: PageSlug): Promise<void> {
    return this.pages.delete(slug);
  }
}
