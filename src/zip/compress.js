import { createReadStream, createWriteStream } from 'node:fs';
import fs from 'node:fs/promises';
import path from 'node:path';
import zlib from 'node:zlib';
import { pipeline } from 'node:stream/promises';

const compress = async () => {
  const fileToCompressPath = path.join('src', 'zip', 'files', 'fileToCompress.txt');
  const compressedFilePath = path.join('src', 'zip', 'files', 'archive.gz');

  try {
    await fs.access(fileToCompressPath);

    const isArchiveExists = await fs.access(compressedFilePath).then(() => true).catch(() => false);
    if (isArchiveExists) {
      await fs.unlink(compressedFilePath);
    }

    const fileReadableStream = createReadStream(fileToCompressPath);
    const gzipTransformStream = zlib.createGzip();
    const fileWritableStream = createWriteStream(compressedFilePath);

    await pipeline(fileReadableStream, gzipTransformStream, fileWritableStream);
  } catch {
    throw new Error('FS operation failed');
  }
};

await compress();
