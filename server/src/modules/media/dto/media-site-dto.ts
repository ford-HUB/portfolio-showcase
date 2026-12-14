import { Expose } from 'class-transformer';
import { IsBase64, IsIn, IsUUID, MaxLength } from 'class-validator';
import {
  MAX_MEDIA_BYTES,
  MEDIA_CONTENT_TYPES,
  type MediaContentType,
} from '../constants/media-constants';

export class MediaIdParamDto {
  @IsUUID()
  id!: string;
}

export class UploadMediaDto {
  @IsIn(MEDIA_CONTENT_TYPES)
  contentType!: MediaContentType;

  @IsBase64()
  @MaxLength(Math.ceil(MAX_MEDIA_BYTES / 3) * 4)
  data!: string;
}

export class MediaAssetDto {
  @Expose()
  id!: string;

  @Expose()
  contentType!: string;
}
