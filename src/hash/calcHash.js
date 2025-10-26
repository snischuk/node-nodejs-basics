import fs from 'node:fs';
import crypto from 'node:crypto';
import path from 'node:path';

const calculateHash = async () => {
  const fileToHashPath = path.join('src', 'hash', 'files', 'fileToCalculateHashFor.txt');
  
  const sha256Hasher = crypto.createHash('sha256');

  const fileReadStream = fs.createReadStream(fileToHashPath);

  fileReadStream.on('data', chunk => {
    sha256Hasher.update(chunk);
  });

  fileReadStream.on('end', () => {
    console.log(sha256Hasher.digest('hex'));
  });

  fileReadStream.on('error', () => {
    throw new Error('FS operation failed');
  });
};

await calculateHash();
