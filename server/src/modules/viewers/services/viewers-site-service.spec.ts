import { ConfigService } from '@nestjs/config';
import { ViewersRepository } from '../repositories/viewers-repository';
import { ViewersSiteService } from './viewers-site-service';

const BROWSER =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36';

function setup() {
  const repository = {
    recordVisit: jest.fn().mockResolvedValue(undefined),
    count: jest.fn().mockResolvedValue(42),
    findRecentFingerprints: jest
      .fn()
      .mockResolvedValue(['a'.repeat(64), 'b'.repeat(64)]),
  };
  const config = {
    getOrThrow: () => 'test-salt-that-is-long-enough-1234567890',
  } as unknown as ConfigService;
  const service = new ViewersSiteService(
    repository as unknown as ViewersRepository,
    config,
  );
  return { service, repository };
}

describe('ViewersSiteService', () => {
  it('records a browser visit under a hashed fingerprint, never the raw IP', async () => {
    const { service, repository } = setup();
    await service.record({ ip: '203.0.113.7', userAgent: BROWSER });

    const [fingerprint] = repository.recordVisit.mock.calls[0] as [string];
    expect(fingerprint).toMatch(/^[0-9a-f]{64}$/);
    expect(fingerprint).not.toContain('203.0.113.7');
  });

  it('stores the browser, OS and device type with the visit', async () => {
    const { service, repository } = setup();
    await service.record({ ip: '203.0.113.7', userAgent: BROWSER });

    expect(repository.recordVisit).toHaveBeenCalledWith(expect.any(String), {
      userAgent: BROWSER,
      browser: 'Chrome',
      os: 'Windows',
      deviceType: 'desktop',
    });
  });

  it('gives the same IP + browser the same fingerprint, and a different browser a new one', async () => {
    const { service, repository } = setup();
    await service.record({ ip: '203.0.113.7', userAgent: BROWSER });
    await service.record({ ip: '203.0.113.7', userAgent: BROWSER });
    await service.record({
      ip: '203.0.113.7',
      userAgent: `${BROWSER} Edg/140`,
    });

    const calls = repository.recordVisit.mock.calls.map(([f]) => f as string);
    expect(calls[0]).toBe(calls[1]);
    expect(calls[2]).not.toBe(calls[0]);
  });

  it.each([
    ['a crawler', { ip: '203.0.113.7', userAgent: 'Googlebot/2.1' }],
    [
      'a headless browser',
      { ip: '203.0.113.7', userAgent: 'HeadlessChrome/140' },
    ],
    [
      'a request with no user agent',
      { ip: '203.0.113.7', userAgent: undefined },
    ],
  ])(
    'does not count %s but still returns the summary',
    async (_label, client) => {
      const { service, repository } = setup();
      const summary = await service.record(client);

      expect(repository.recordVisit).not.toHaveBeenCalled();
      expect(summary.total).toBe(42);
    },
  );

  it('returns the total and short avatar seeds for the recent viewers', async () => {
    const { service } = setup();
    const summary = await service.summary();

    expect(summary).toEqual({
      total: 42,
      recent: [{ seed: 'a'.repeat(16) }, { seed: 'b'.repeat(16) }],
    });
  });
});
