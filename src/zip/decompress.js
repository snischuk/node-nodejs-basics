import fs from 'node:fs/promises';
import path from 'node:path';
import zlib from 'node:zlib';
import { createReadStream, createWriteStream } from 'node:fs';
import { pipeline } from 'node:stream/promises';

const decompress = async () => {
  const compressedFilePath = path.join('src', 'zip', 'files', 'archive.gz');
  const decompressedFilePath = path.join('src', 'zip', 'files', 'fileToCompress.txt');

  try {
    await fs.access(compressedFilePath);

    const isDecompressedExists = await fs
      .access(decompressedFilePath)
      .then(() => true)
      .catch(() => false);

    if (isDecompressedExists) {
      await fs.unlink(decompressedFilePath);
    }

    const compressedReadableStream = createReadStream(compressedFilePath);
    const gunzipTransformStream = zlib.createGunzip();
    const decompressedWritableStream = createWriteStream(decompressedFilePath);

    await pipeline(compressedReadableStream, gunzipTransformStream, decompressedWritableStream);
  } catch {
    throw new Error('FS operation failed');
  }
};

await decompress();
