import { promises as fs } from 'fs';
import path from 'path';

const list = async () => {
  try {
    const folderPath = path.join(process.cwd(), 'src', 'fs', 'files');

    const isFolderExists = await fs
      .access(folderPath)
      .then(() => true)
      .catch(() => false);

    if (!isFolderExists) {
      throw new Error('FS operation failed');
    }

    const files = await fs.readdir(folderPath);
    console.log(files);
  } catch {
    throw new Error('FS operation failed');
  }
};

await list();
