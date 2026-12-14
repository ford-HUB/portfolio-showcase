import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { toDto } from '../../../shared/utils/to-dto';
import {
  MAX_MEDIA_BYTES,
  type MediaContentType,
} from '../constants/media-constants';
import { MediaAssetDto, UploadMediaDto } from '../dto/media-site-dto';
import { MediaRepository } from '../repositories/media-repository';

const SIGNATURES: Record<MediaContentType, (bytes: Buffer) => boolean> = {
  'image/png': (b) =>
    b.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])),
  'image/jpeg': (b) => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff,
  'image/webp': (b) =>
    b.toString('ascii', 0, 4) === 'RIFF' &&
    b.toString('ascii', 8, 12) === 'WEBP',
};

export type StoredMedia = { contentType: string; bytes: Buffer };

@Injectable()
export class MediaSiteService {
  constructor(private readonly media: MediaRepository) {}

  async upload({ contentType, data }: UploadMediaDto): Promise<MediaAssetDto> {
    const bytes = Buffer.from(data, 'base64');
    if (bytes.length === 0 || bytes.length > MAX_MEDIA_BYTES) {
      throw new BadRequestException('Image must be under 600 KB');
    }
    // The declared type is what the file is served as, so it must match the bytes.
    if (!SIGNATURES[contentType](bytes)) {
      throw new BadRequestException(`File is not a valid ${contentType}`);
    }
    const asset = await this.media.create(contentType, new Uint8Array(bytes));
    return toDto(MediaAssetDto, asset);
  }

  async find(id: string): Promise<StoredMedia> {
    const asset = await this.media.findById(id);
    if (!asset) throw new NotFoundException('Image not found');
    return { contentType: asset.contentType, bytes: Buffer.from(asset.bytes) };
  }
}
