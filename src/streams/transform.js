import { pipeline } from 'node:stream/promises';
import { Transform } from 'node:stream';

const transform = async () => {
  const reverseTransform = new Transform({
    transform(chunk, _encoding, callback) {
      const reversed = chunk.toString().split('').reverse().join('');
      callback(null, reversed);
    }
  });

  try {
    await pipeline(process.stdin, reverseTransform, process.stdout);
  } catch {
    throw new Error('FS operation failed');
  }
};

await transform();
