import { promises as fs } from 'fs';
import { join } from 'path';

const create = async () => {
  const filePath = join(process.cwd(), 'src', 'fs', 'files', 'fresh.txt');

  try {
    await fs.writeFile(filePath, 'I am fresh and young', { flag: 'wx' });
  } catch {
    throw new Error('FS operation failed');
  }
};

await create();

