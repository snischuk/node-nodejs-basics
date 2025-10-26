import fs from 'node:fs';
import path from 'node:path';
import { once } from 'node:events';

const read = async () => {
  const filePath = path.join('src', 'streams', 'files', 'fileToRead.txt');
  const readable = fs.createReadStream(filePath, { encoding: 'utf-8' });

  readable.on('error', () => {
    throw new Error('FS operation failed');
  });

  readable.on('data', chunk => {
    process.stdout.write(chunk);
  });

  await once(readable, 'end');

  process.stdout.write('\n');
};

await read();
