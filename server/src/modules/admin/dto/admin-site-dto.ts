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
  /** Sent once at sign-in; only its SHA-256 is kept on the server. */
  @Expose()
  token!: string;
}
