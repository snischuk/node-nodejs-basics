import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const spawnChildProcess = async (args) => {
  const childScriptPath = path.join(__dirname, 'files', 'script.js');

  const childProcess = spawn('node', [childScriptPath, ...args], {
    stdio: ['pipe', 'pipe', process.stderr],
  });

  
  process.stdin.pipe(childProcess.stdin);
  childProcess.stdout.pipe(process.stdout);

  childProcess.on('close', (exitCode) => {
    console.log(`Child process exited with code ${exitCode}`);
  });

  childProcess.on('error', (err) => {
    console.error('Child process error:', err);
  });
};

spawnChildProcess(['arg1', 'arg2']);
