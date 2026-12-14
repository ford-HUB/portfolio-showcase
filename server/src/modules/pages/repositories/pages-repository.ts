import { Injectable } from '@nestjs/common';
import { Prisma } from '../../../infrastructures/prisma/generated/client';
import { PrismaService } from '../../../infrastructures/prisma/prisma-service';
import type { PageSlug } from '../constants/page-constants';

const LAYOUT_SELECT = { slug: true, document: true, updatedAt: true } as const;

@Injectable()
export class PagesRepository {
  constructor(private readonly prisma: PrismaService) {}

  findBySlug(slug: PageSlug) {
    return this.prisma.pageLayout.findUnique({
      where: { slug },
      select: LAYOUT_SELECT,
    });
  }

  upsert(slug: PageSlug, document: Prisma.InputJsonObject) {
    return this.prisma.pageLayout.upsert({
      where: { slug },
      create: { slug, document },
      update: { document },
      select: LAYOUT_SELECT,
    });
  }

  async delete(slug: PageSlug): Promise<void> {
    await this.prisma.pageLayout.deleteMany({ where: { slug } });
  }
}
