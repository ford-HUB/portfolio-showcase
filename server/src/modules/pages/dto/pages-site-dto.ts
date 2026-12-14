import { Expose, Type } from 'class-transformer';
import {
  ArrayMaxSize,
  Equals,
  IsArray,
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  Matches,
  Max,
  MaxLength,
  Min,
  ValidateNested,
} from 'class-validator';
import {
  IsStringRecord,
  IsTextOrListRecord,
} from '../../../shared/validators/record-validators';
import {
  DOCUMENT_VERSION,
  HREF_PATTERN,
  ID_PATTERN,
  MAX_ITEMS_PER_SECTION,
  MAX_LINKS_PER_ITEM,
  MAX_LIST_LENGTH,
  MAX_SECTIONS,
  MAX_TEXT_LENGTH,
  PAGE_SLUGS,
  SECTION_TYPES,
  type PageSlug,
} from '../constants/page-constants';

export class PageSlugParamDto {
  @IsIn(PAGE_SLUGS)
  slug!: PageSlug;
}

export class PageLinkDto {
  @IsString()
  @MaxLength(40)
  label!: string;

  /** Empty means "locked": the site shows a request-access link instead. */
  @IsString()
  @MaxLength(500)
  @Matches(HREF_PATTERN, {
    message: 'href must be a relative path or http(s) URL',
  })
  href!: string;
}

export class PageItemDto {
  @Matches(ID_PATTERN)
  id!: string;

  @IsOptional()
  @IsString()
  @MaxLength(64)
  icon?: string;

  @IsOptional()
  @IsString()
  @MaxLength(64)
  image?: string;

  @IsOptional()
  @IsString()
  @MaxLength(64)
  logo?: string;

  @IsOptional()
  @IsString()
  @MaxLength(64)
  accent?: string;

  @IsTextOrListRecord(MAX_TEXT_LENGTH, MAX_LIST_LENGTH)
  fields!: Record<string, string | string[]>;

  @IsOptional()
  @IsArray()
  @ArrayMaxSize(MAX_LINKS_PER_ITEM)
  @ValidateNested({ each: true })
  @Type(() => PageLinkDto)
  links?: PageLinkDto[];
}

export class PageSectionDto {
  @Matches(ID_PATTERN)
  id!: string;

  @IsIn(SECTION_TYPES)
  type!: (typeof SECTION_TYPES)[number];

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(4)
  columns?: number;

  @IsStringRecord(MAX_TEXT_LENGTH)
  fields!: Record<string, string>;

  @IsArray()
  @ArrayMaxSize(MAX_ITEMS_PER_SECTION)
  @ValidateNested({ each: true })
  @Type(() => PageItemDto)
  items!: PageItemDto[];
}

export class PageDocumentDto {
  @Equals(DOCUMENT_VERSION)
  version!: number;

  @IsArray()
  @ArrayMaxSize(MAX_SECTIONS)
  @ValidateNested({ each: true })
  @Type(() => PageSectionDto)
  sections!: PageSectionDto[];

  @IsStringRecord(MAX_TEXT_LENGTH)
  footer!: Record<string, string>;
}

export class PageLayoutDto {
  @Expose()
  slug!: PageSlug;

  /** Returned as stored; it was validated as a PageDocumentDto when written. */
  @Expose()
  document!: object;

  @Expose()
  updatedAt!: Date;
}
