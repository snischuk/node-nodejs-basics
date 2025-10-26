import { promises as fs } from 'fs';
import path from 'path';

const rename = async () => {
  try {
    const folderPath = path.join(process.cwd(), 'src', 'fs', 'files');
    const oldFilePath = path.join(folderPath, 'wrongFilename.txt');
    const newFilePath = path.join(folderPath, 'properFilename.md');

    const isOldFileExists = await fs
      .access(oldFilePath)
      .then(() => true)
      .catch(() => false);

    const isNewFileExists = await fs
      .access(newFilePath)
      .then(() => true)
      .catch(() => false);

    if (!isOldFileExists || isNewFileExists) {
      throw new Error('FS operation failed');
    }

    await fs.rename(oldFilePath, newFilePath);
  } catch {
    throw new Error('FS operation failed');
  }
};

await rename();
