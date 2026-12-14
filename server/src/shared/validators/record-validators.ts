import { registerDecorator, ValidationOptions } from 'class-validator';

const isPlainObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const KEY_PATTERN = /^[a-zA-Z][a-zA-Z0-9]{0,39}$/;
const MAX_KEYS = 30;

interface RecordLimits {
  maxText: number;
  /** When set, a value may also be an array of strings up to this length. */
  maxList?: number;
}

function isValidRecord(value: unknown, limits: RecordLimits): boolean {
  if (!isPlainObject(value)) return false;
  const entries = Object.entries(value);
  if (entries.length > MAX_KEYS) return false;
  return entries.every(([key, entry]) => {
    if (!KEY_PATTERN.test(key)) return false;
    if (typeof entry === 'string') return entry.length <= limits.maxText;
    if (limits.maxList === undefined || !Array.isArray(entry)) return false;
    return (
      entry.length <= limits.maxList &&
      entry.every(
        (part) => typeof part === 'string' && part.length <= limits.maxText,
      )
    );
  });
}

function recordDecorator(limits: RecordLimits, message: string) {
  return (options?: ValidationOptions) =>
    (target: object, propertyName: string) =>
      registerDecorator({
        name: 'isTextRecord',
        target: target.constructor,
        propertyName,
        options: { message, ...options },
        validator: { validate: (value) => isValidRecord(value, limits) },
      });
}

export const IsStringRecord = (maxText: number, options?: ValidationOptions) =>
  recordDecorator(
    { maxText },
    '$property must map short camelCase keys to strings',
  )(options);

export const IsTextOrListRecord = (
  maxText: number,
  maxList: number,
  options?: ValidationOptions,
) =>
  recordDecorator(
    { maxText, maxList },
    '$property must map short camelCase keys to strings or string lists',
  )(options);
