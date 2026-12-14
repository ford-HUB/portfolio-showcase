import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createHmac } from 'node:crypto';
import { ClientInfo } from '../../../shared/types/client-info';
import { toDto } from '../../../shared/utils/to-dto';
import { ViewerSummaryDto } from '../dto/viewers-site-dto';
import { ViewersRepository } from '../repositories/viewers-repository';

const RECENT_VIEWERS = 3;
const AVATAR_SEED_LENGTH = 16;
const AUTOMATED_AGENT =
  /bot|crawl|spider|slurp|headless|lighthouse|preview|monitor|curl|wget|python-requests/i;

@Injectable()
export class ViewersSiteService {
  private readonly salt: string;

  constructor(
    private readonly viewers: ViewersRepository,
    config: ConfigService,
  ) {
    this.salt = config.getOrThrow<string>('VIEWER_HASH_SALT');
  }

  /** Counts this visitor once per IP + browser, then returns the summary. */
  async record(client: ClientInfo): Promise<ViewerSummaryDto> {
    const { ip, userAgent } = client;
    if (ip && userAgent && !AUTOMATED_AGENT.test(userAgent)) {
      await this.viewers.recordVisit(this.fingerprint(ip, userAgent));
    }
    return this.summary();
  }

  async summary(): Promise<ViewerSummaryDto> {
    const [total, recent] = await Promise.all([
      this.viewers.count(),
      this.viewers.findRecentFingerprints(RECENT_VIEWERS),
    ]);
    return toDto(ViewerSummaryDto, {
      total,
      recent: recent.map((fingerprint) => ({
        seed: fingerprint.slice(0, AVATAR_SEED_LENGTH),
      })),
    });
  }

  private fingerprint(ip: string, userAgent: string): string {
    return createHmac('sha256', this.salt)
      .update(`${ip}\n${userAgent}`)
      .digest('hex');
  }
}
