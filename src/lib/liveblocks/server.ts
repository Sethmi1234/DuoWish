import { Liveblocks } from '@liveblocks/node';

declare global {
  // eslint-disable-next-line no-var
  var liveblocksServerClient: { key: string; client: Liveblocks } | undefined;
}

export function isLiveblocksConfigured(): boolean {
  const key = process.env.LIVEBLOCKS_SECRET_KEY?.trim();
  return Boolean(key && !key.includes('replace_with'));
}

export function getLiveblocksClient(): Liveblocks | null {
  if (!isLiveblocksConfigured()) return null;
  const key = process.env.LIVEBLOCKS_SECRET_KEY!.trim();

  if (globalThis.liveblocksServerClient?.key === key) {
    return globalThis.liveblocksServerClient.client;
  }

  const client = new Liveblocks({ secret: key });
  globalThis.liveblocksServerClient = { key, client };
  return client;
}
