import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../infrastructures/prisma/prisma-service';
import { DeviceInfo } from '../../../shared/utils/parse-user-agent';

@Injectable()
export class ViewersRepository {
  constructor(private readonly prisma: PrismaService) {}

  async recordVisit(fingerprint: string, device: DeviceInfo): Promise<void> {
    await this.prisma.viewer.upsert({
      where: { fingerprint },
      create: { fingerprint, ...device },
      update: { visits: { increment: 1 }, ...device },
      select: { id: true },
    });
  }

  count(): Promise<number> {
    return this.prisma.viewer.count();
  }

  findRecentFingerprints(limit: number): Promise<string[]> {
    return this.prisma.viewer
      .findMany({
        orderBy: { lastSeenAt: 'desc' },
        take: limit,
        select: { fingerprint: true },
      })
      .then((rows) => rows.map((row) => row.fingerprint));
  }
}
