import { promises as fs } from 'fs';
import path from 'path';

const read = async () => {
  try {
    const folderPath = path.join(process.cwd(), 'src', 'fs', 'files');
    const filePath = path.join(folderPath, 'fileToRead.txt');

    const isFileExists = await fs
      .access(filePath)
      .then(() => true)
      .catch(() => false);

    if (!isFileExists) {
      throw new Error('FS operation failed');
    }

    const content = await fs.readFile(filePath, 'utf8');
    console.log(content);
  } catch {
    throw new Error('FS operation failed');
  }
};

await read();
