import { mkdir, writeFile } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { randomUUID } from 'node:crypto';

const uploadRoot = '/tmp/cosplaycast';

export async function storeLocalFile(buffer: Buffer, originalName: string): Promise<string> {
  await mkdir(uploadRoot, { recursive: true });
  const extension = extname(originalName) || '.jpg';
  const filename = `${randomUUID()}${extension}`;
  await writeFile(join(uploadRoot, filename), buffer);
  return `/uploads/${filename}`;
}
