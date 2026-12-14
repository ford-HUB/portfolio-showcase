import { HttpStatus, UnauthorizedException } from '@nestjs/common';
import { hashPasscode } from '../../../shared/utils/passcode-hash';
import { AdminRepository } from '../repositories/admin-repository';
import { AdminSiteService, hashSessionToken } from './admin-site-service';

const PASSCODE = 'correct horse battery';
const IP = '203.0.113.7';

async function setup({ withPasscode = true } = {}) {
  const repository = {
    findPasscode: jest
      .fn()
      .mockResolvedValue(withPasscode ? await hashPasscode(PASSCODE) : null),
    createSession: jest.fn().mockResolvedValue(undefined),
    findActiveSession: jest.fn().mockResolvedValue(null),
    deleteSession: jest.fn().mockResolvedValue(undefined),
  };
  const service = new AdminSiteService(
    repository as unknown as AdminRepository,
  );
  return { service, repository };
}

describe('AdminSiteService', () => {
  it('issues a token for the right passcode and stores only its hash', async () => {
    const { service, repository } = await setup();
    const session = await service.signIn(PASSCODE, IP);

    expect(session.token).toMatch(/^[\w-]{43}$/);
    const [storedHash, expiresAt] = repository.createSession.mock.calls[0] as [
      string,
      Date,
    ];
    expect(storedHash).toBe(hashSessionToken(session.token));
    expect(storedHash).not.toContain(session.token);
    expect(expiresAt.getTime()).toBeGreaterThan(Date.now());
  });

  it('rejects a wrong passcode without creating a session', async () => {
    const { service, repository } = await setup();

    await expect(service.signIn('wrong passcode', IP)).rejects.toBeInstanceOf(
      UnauthorizedException,
    );
    expect(repository.createSession).not.toHaveBeenCalled();
  });

  it('rejects every passcode until one has been set', async () => {
    const { service } = await setup({ withPasscode: false });

    await expect(service.signIn(PASSCODE, IP)).rejects.toBeInstanceOf(
      UnauthorizedException,
    );
  });

  it('locks an IP out after five failures, even for the right passcode', async () => {
    const { service } = await setup();
    for (let i = 0; i < 5; i += 1) {
      await expect(service.signIn('wrong passcode', IP)).rejects.toThrow();
    }

    await expect(service.signIn(PASSCODE, IP)).rejects.toMatchObject({
      status: HttpStatus.TOO_MANY_REQUESTS,
    });
    await expect(
      service.signIn(PASSCODE, '198.51.100.1'),
    ).resolves.toBeTruthy();
  });

  it('looks sessions up by the token hash', async () => {
    const { service, repository } = await setup();
    await service.findSession('some-token');

    expect(repository.findActiveSession).toHaveBeenCalledWith(
      hashSessionToken('some-token'),
    );
  });
});
