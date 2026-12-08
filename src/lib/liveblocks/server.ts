import { Liveblocks } from '@liveblocks/node';

export function isLiveblocksConfigured(): boolean {
  const key = process.env.LIVEBLOCKS_SECRET_KEY?.trim();
  return Boolean(key && !key.includes('replace_with'));
}

export function getLiveblocksClient(): Liveblocks | null {
  if (!isLiveblocksConfigured()) return null;
  return new Liveblocks({
    secret: process.env.LIVEBLOCKS_SECRET_KEY!,
  });
}
