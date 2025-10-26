import { promises as fs } from 'fs';
import path from 'path';

const copy = async () => {
  try {
    const sourceFolderPath = path.join(process.cwd(), 'src', 'fs', 'files');
    const destinationFolderPath = path.join(process.cwd(), 'src', 'fs', 'files_copy');

    const isSourceFolderExists = await fs
      .access(sourceFolderPath)
      .then(() => true)
      .catch(() => false);

    if (!isSourceFolderExists) throw new Error('FS operation failed');

    const isDestinationFolderExists = await fs
      .access(destinationFolderPath)
      .then(() => true)
      .catch(() => false);

    if (isDestinationFolderExists) throw new Error('FS operation failed');

    await fs.mkdir(destinationFolderPath, { recursive: true });

    const copyFolderRecursively = async (currentSource, currentDestination) => {
      const itemsInsideFolder = await fs.readdir(currentSource, { withFileTypes: true });

      for (const item of itemsInsideFolder) {
        const currentSourcePath = path.join(currentSource, item.name);
        const currentDestinationPath = path.join(currentDestination, item.name);

        if (item.isDirectory()) {
          await fs.mkdir(currentDestinationPath);
          await copyFolderRecursively(currentSourcePath, currentDestinationPath);
        } else {
          await fs.copyFile(currentSourcePath, currentDestinationPath);
        }
      }
    };

    await copyFolderRecursively(sourceFolderPath, destinationFolderPath);
  } catch {
    throw new Error('FS operation failed');
  }
};

await copy();
