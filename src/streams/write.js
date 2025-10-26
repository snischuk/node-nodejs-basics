import fs from 'node:fs';
import path from 'node:path';
import { once } from 'node:events';

const write = async () => {
  const outputFilePath = path.join('src', 'streams', 'files', 'fileToWrite.txt');

  const fileWritableStream = fs.createWriteStream(outputFilePath, { encoding: 'utf-8' });

  fileWritableStream.on('error', () => {
    throw new Error('FS operation failed');
  });

  process.stdin.on('data', chunk => {
    fileWritableStream.write(chunk);
  });

  process.stdin.on('error', () => {
    throw new Error('FS operation failed');
  });

  await once(process.stdin, 'end');

  fileWritableStream.end();
};

await write();
