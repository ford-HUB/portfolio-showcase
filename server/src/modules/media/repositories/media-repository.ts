import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../infrastructures/prisma/prisma-service';

@Injectable()
export class MediaRepository {
  constructor(private readonly prisma: PrismaService) {}

  create(contentType: string, bytes: Uint8Array<ArrayBuffer>) {
    return this.prisma.mediaAsset.create({
      data: { contentType, bytes },
      select: { id: true, contentType: true },
    });
  }

  findById(id: string) {
    return this.prisma.mediaAsset.findUnique({
      where: { id },
      select: { contentType: true, bytes: true },
    });
  }
}
