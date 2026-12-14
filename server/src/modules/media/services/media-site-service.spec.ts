import { BadRequestException } from '@nestjs/common';
import { MAX_MEDIA_BYTES } from '../constants/media-constants';
import { MediaRepository } from '../repositories/media-repository';
import { MediaSiteService } from './media-site-service';

const PNG = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13]);
const WEBP = Buffer.concat([
  Buffer.from('RIFF'),
  Buffer.alloc(4),
  Buffer.from('WEBPVP8 '),
]);

function setup() {
  const repository = {
    create: jest
      .fn()
      .mockResolvedValue({ id: 'abc', contentType: 'image/png' }),
    findById: jest.fn(),
  };
  return {
    service: new MediaSiteService(repository as unknown as MediaRepository),
    repository,
  };
}

describe('MediaSiteService', () => {
  it('stores an image whose bytes match its declared type', async () => {
    const { service, repository } = setup();
    await service.upload({
      contentType: 'image/png',
      data: PNG.toString('base64'),
    });
    await service.upload({
      contentType: 'image/webp',
      data: WEBP.toString('base64'),
    });
    expect(repository.create).toHaveBeenCalledTimes(2);
  });

  it('rejects bytes that do not match the declared type', async () => {
    const { service, repository } = setup();
    const html = Buffer.from('<script>alert(1)</script>').toString('base64');
    await expect(
      service.upload({ contentType: 'image/png', data: html }),
    ).rejects.toBeInstanceOf(BadRequestException);
    await expect(
      service.upload({
        contentType: 'image/jpeg',
        data: PNG.toString('base64'),
      }),
    ).rejects.toBeInstanceOf(BadRequestException);
    expect(repository.create).not.toHaveBeenCalled();
  });

  it('rejects empty and oversized files', async () => {
    const { service } = setup();
    const big = Buffer.concat([PNG, Buffer.alloc(MAX_MEDIA_BYTES)]);
    await expect(
      service.upload({ contentType: 'image/png', data: '' }),
    ).rejects.toBeInstanceOf(BadRequestException);
    await expect(
      service.upload({
        contentType: 'image/png',
        data: big.toString('base64'),
      }),
    ).rejects.toBeInstanceOf(BadRequestException);
  });
});
