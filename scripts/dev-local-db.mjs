import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { MongoMemoryServer } from 'mongodb-memory-server';

const rootDir = process.cwd();
const dbPath = path.join(rootDir, '.local-mongo-data');
const envLocalPath = path.join(rootDir, '.env.local');

function loadEnvFile(filePath) {
  const result = {};
  if (!fs.existsSync(filePath)) return result;
  const lines = fs.readFileSync(filePath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const val = trimmed.slice(eq + 1).trim();
    result[key] = val;
  }
  return result;
}

async function main() {
  fs.mkdirSync(dbPath, { recursive: true });

  console.log('Starting local MongoDB database for CardTogether...');
  let mongod;
  try {
    mongod = await MongoMemoryServer.create({
      instance: {
        dbPath,
        storageEngine: 'wiredTiger',
      },
    });
  } catch (err) {
    console.warn(
      'Persistent wiredTiger start failed, falling back to ephemeral local MongoDB:',
      err instanceof Error ? err.message : err
    );
    mongod = await MongoMemoryServer.create();
  }

  const localMongoUri = mongod.getUri('cardtogether');
  console.log('Local MongoDB ready at:', localMongoUri);

  const fileEnv = loadEnvFile(envLocalPath);
  const existingSecret = fileEnv.AUTH_SECRET || process.env.AUTH_SECRET;
  const authSecret =
    existingSecret && !existingSecret.includes('replace-with')
      ? existingSecret
      : 'cardtogether-local-dev-secret-at-least-32-chars';

  const port = process.env.PORT || '3000';
  const childEnv = {
    ...process.env,
    ...fileEnv,
    MONGODB_URI: localMongoUri,
    LOCAL_MONGODB_URI: localMongoUri,
    AUTH_SECRET: authSecret,
    AUTH_URL: fileEnv.AUTH_URL || `http://localhost:${port}`,
    NEXT_PUBLIC_APP_URL:
      fileEnv.NEXT_PUBLIC_APP_URL || `http://localhost:${port}`,
  };

  console.log(`Launching Next.js dev server on http://localhost:${port} ...`);
  const nextProc = spawn('npx', ['next', 'dev', '-p', port], {
    cwd: rootDir,
    shell: true,
    env: childEnv,
    stdio: 'inherit',
  });

  const shutdown = async () => {
    nextProc.kill('SIGTERM');
    await mongod.stop();
    process.exit(0);
  };

  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);

  nextProc.on('exit', async (code) => {
    await mongod.stop();
    process.exit(code ?? 0);
  });
}

main().catch((err) => {
  console.error('Failed to start local CardTogether server:', err);
  process.exit(1);
});
