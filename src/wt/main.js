import { Worker } from 'worker_threads';
import os from 'os';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const performCalculations = async () => {
  const cpuCount = os.cpus().length;
  const workerPath = path.resolve(__dirname, 'worker.js');

  const workerPromises = Array.from({ length: cpuCount }, (_, index) => {
    return new Promise((resolve) => {
      const worker = new Worker(workerPath);

      worker.on('message', (message) => resolve(message));
      worker.on('error', () => resolve({ status: 'error', data: null }));

      const numberToSend = 10 + index;
      worker.postMessage(numberToSend);
    });
  });

  const results = await Promise.all(workerPromises);

  console.log(results);
};

await performCalculations();
