import { promises as fs } from 'fs';
import path from 'path';

const remove = async () => {
  try {
    const folderPath = path.join(process.cwd(), 'src', 'fs', 'files');
    const fileToDeletePath = path.join(folderPath, 'fileToRemove.txt');

    const isFileExists = await fs
      .access(fileToDeletePath)
      .then(() => true)
      .catch(() => false);

    if (!isFileExists) {
      throw new Error('FS operation failed');
    }

    await fs.unlink(fileToDeletePath);
  } catch {
    throw new Error('FS operation failed');
  }
};

await remove();
