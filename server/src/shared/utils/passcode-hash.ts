import { randomBytes, scrypt, timingSafeEqual } from 'node:crypto';

const scryptAsync = (passcode: string, salt: Buffer, keyLength: number) =>
  new Promise<Buffer>((resolve, reject) =>
    scrypt(passcode, salt, keyLength, (error, key) =>
      error ? reject(error) : resolve(key),
    ),
  );

const KEY_LENGTH = 64;
const SALT_BYTES = 16;

export interface PasscodeHash {
  salt: string;
  hash: string;
}

export async function hashPasscode(passcode: string): Promise<PasscodeHash> {
  const salt = randomBytes(SALT_BYTES);
  const hash = await scryptAsync(passcode, salt, KEY_LENGTH);
  return { salt: salt.toString('hex'), hash: hash.toString('hex') };
}

export async function verifyPasscode(
  passcode: string,
  stored: PasscodeHash,
): Promise<boolean> {
  const expected = Buffer.from(stored.hash, 'hex');
  const actual = await scryptAsync(
    passcode,
    Buffer.from(stored.salt, 'hex'),
    expected.length,
  );
  return timingSafeEqual(actual, expected);
}
