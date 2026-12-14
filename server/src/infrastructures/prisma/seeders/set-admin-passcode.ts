import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { hashPasscode } from '../../../shared/utils/passcode-hash';
import { PrismaClient } from '../generated/client';

const MIN_LENGTH = 8;
const MAX_LENGTH = 128;

async function readPiped(): Promise<string> {
  let input = '';
  process.stdin.setEncoding('utf8');
  for await (const chunk of process.stdin) input += chunk as string;
  return input.split(/\r?\n/)[0] ?? '';
}

function promptHidden(question: string): Promise<string> {
  const { stdin, stdout } = process;
  return new Promise((resolve, reject) => {
    let value = '';
    const finish = (error?: Error) => {
      stdin.off('data', onData);
      stdin.setRawMode(false);
      stdin.pause();
      stdout.write('\n');
      if (error) reject(error);
      else resolve(value);
    };
    const onData = (chunk: string) => {
      for (const char of chunk) {
        if (char === '\r' || char === '\n') return finish();
        if (char === '\u0003') return finish(new Error('Cancelled.'));
        if (char === '\u007f' || char === '\b') value = value.slice(0, -1);
        else value += char;
      }
    };
    stdout.write(question);
    stdin.setEncoding('utf8');
    stdin.setRawMode(true);
    stdin.resume();
    stdin.on('data', onData);
  });
}

async function main() {
  const interactive = process.stdin.isTTY === true;
  const passcode = interactive
    ? await promptHidden('New admin passcode: ')
    : await readPiped();
  if (passcode.length < MIN_LENGTH || passcode.length > MAX_LENGTH) {
    throw new Error(
      `The passcode must be ${MIN_LENGTH}–${MAX_LENGTH} characters.`,
    );
  }
  if (interactive && (await promptHidden('Confirm passcode: ')) !== passcode) {
    throw new Error('The passcodes did not match.');
  }

  const prisma = new PrismaClient({
    adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
  });
  try {
    const { salt, hash } = await hashPasscode(passcode);
    const [, revoked] = await prisma.$transaction([
      prisma.adminPasscode.upsert({
        where: { id: 1 },
        create: { id: 1, salt, hash },
        update: { salt, hash },
      }),
      prisma.adminSession.deleteMany(),
    ]);
    console.log(
      `Admin passcode saved. Signed out ${revoked.count} existing session(s).`,
    );
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
