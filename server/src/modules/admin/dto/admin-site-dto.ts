import { Expose } from 'class-transformer';
import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class AdminSignInDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(128)
  passcode!: string;
}

export class AdminSessionStatusDto {
  @Expose()
  expiresAt!: Date;
}

export class AdminSessionDto extends AdminSessionStatusDto {
  /** Only its hash is stored. */
  @Expose()
  token!: string;
}
