import { Expose, Type } from 'class-transformer';

export class RecentViewerDto {
  /** Avatar seed from fingerprint. */
  @Expose()
  seed!: string;
}

export class ViewerSummaryDto {
  @Expose()
  total!: number;

  @Expose()
  @Type(() => RecentViewerDto)
  recent!: RecentViewerDto[];
}
