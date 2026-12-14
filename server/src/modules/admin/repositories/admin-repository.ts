import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../infrastructures/prisma/prisma-service';
import type { PasscodeHash } from '../../../shared/utils/passcode-hash';
import type { AdminSession } from '../types/admin-session';

const PASSCODE_ROW_ID = 1;

@Injectable()
export class AdminRepository {
  constructor(private readonly prisma: PrismaService) {}

  findPasscode(): Promise<PasscodeHash | null> {
    return this.prisma.adminPasscode.findUnique({
      where: { id: PASSCODE_ROW_ID },
      select: { salt: true, hash: true },
    });
  }

  async createSession(tokenHash: string, expiresAt: Date): Promise<void> {
    await this.prisma.$transaction([
      this.prisma.adminSession.deleteMany({
        where: { expiresAt: { lte: new Date() } },
      }),
      this.prisma.adminSession.create({
        data: { tokenHash, expiresAt },
        select: { id: true },
      }),
    ]);
  }

  findActiveSession(tokenHash: string): Promise<AdminSession | null> {
    return this.prisma.adminSession.findFirst({
      where: { tokenHash, expiresAt: { gt: new Date() } },
      select: { id: true, expiresAt: true },
    });
  }

  async deleteSession(id: number): Promise<void> {
    await this.prisma.adminSession.deleteMany({ where: { id } });
  }
}
