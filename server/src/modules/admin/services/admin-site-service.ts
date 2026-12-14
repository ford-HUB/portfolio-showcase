import {
  HttpException,
  HttpStatus,
  Injectable,
  Logger,
  UnauthorizedException,
} from '@nestjs/common';
import { createHash, randomBytes } from 'node:crypto';
import { verifyPasscode } from '../../../shared/utils/passcode-hash';
import { toDto } from '../../../shared/utils/to-dto';
import { AdminSessionDto } from '../dto/admin-site-dto';
import { AdminRepository } from '../repositories/admin-repository';
import type { AdminSession } from '../types/admin-session';

const SESSION_TTL_MS = 12 * 60 * 60 * 1000;
const MAX_FAILED_ATTEMPTS = 5;
const LOCKOUT_WINDOW_MS = 15 * 60 * 1000;

interface FailedAttempts {
  count: number;
  resetAt: number;
}

export const hashSessionToken = (token: string) =>
  createHash('sha256').update(token).digest('hex');

@Injectable()
export class AdminSiteService {
  private readonly logger = new Logger(AdminSiteService.name);
  /** Per-IP failure counts. In memory on purpose: a restart only resets the lockout. */
  private readonly failures = new Map<string, FailedAttempts>();

  constructor(private readonly admin: AdminRepository) {}

  async signIn(
    passcode: string,
    ip: string | undefined,
  ): Promise<AdminSessionDto> {
    const key = ip ?? 'unknown';
    this.assertNotLocked(key);

    const stored = await this.admin.findPasscode();
    if (!stored) {
      this.logger.warn(
        'Sign-in attempted before an admin passcode was set (pnpm admin:passcode)',
      );
    }
    const valid = stored ? await verifyPasscode(passcode, stored) : false;
    if (!valid) {
      this.recordFailure(key);
      throw new UnauthorizedException('Incorrect passcode');
    }
    this.failures.delete(key);

    const token = randomBytes(32).toString('base64url');
    const expiresAt = new Date(Date.now() + SESSION_TTL_MS);
    await this.admin.createSession(hashSessionToken(token), expiresAt);
    return toDto(AdminSessionDto, { token, expiresAt });
  }

  findSession(token: string): Promise<AdminSession | null> {
    return this.admin.findActiveSession(hashSessionToken(token));
  }

  signOut(sessionId: number): Promise<void> {
    return this.admin.deleteSession(sessionId);
  }

  private assertNotLocked(key: string) {
    const entry = this.failures.get(key);
    if (!entry) return;
    const now = Date.now();
    if (entry.resetAt <= now) {
      this.failures.delete(key);
      return;
    }
    if (entry.count >= MAX_FAILED_ATTEMPTS) {
      const minutes = Math.ceil((entry.resetAt - now) / 60_000);
      throw new HttpException(
        `Too many attempts. Try again in ${minutes} minute${minutes === 1 ? '' : 's'}.`,
        HttpStatus.TOO_MANY_REQUESTS,
      );
    }
  }

  private recordFailure(key: string) {
    const now = Date.now();
    for (const [other, entry] of this.failures) {
      if (entry.resetAt <= now) this.failures.delete(other);
    }
    const entry = this.failures.get(key);
    if (entry) entry.count += 1;
    else this.failures.set(key, { count: 1, resetAt: now + LOCKOUT_WINDOW_MS });
  }
}
