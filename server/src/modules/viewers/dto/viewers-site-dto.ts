import { Expose, Type } from 'class-transformer';

export class RecentViewerDto {
  /** Seeds the visitor's generated avatar; derived from the fingerprint, not the IP. */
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
