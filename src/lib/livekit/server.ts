import { AccessToken } from 'livekit-server-sdk';

function cleanEnv(value?: string): string {
  return (value || '').trim().replace(/^["']|["']$/g, '').trim();
}

/**
 * Detects if a secret was accidentally copied from a masked UI field (e.g. •••••••• or ****).
 */
export function isMaskedSecret(secret: string): boolean {
  if (!secret) return false;
  return /[•●*·]/.test(secret) || secret.includes('\u00e2\u0080\u00a2');
}

/**
 * Checks whether LiveKit credentials and server URL are present and non-placeholder.
 */
export function isLivekitConfigured(): boolean {
  const apiKey = cleanEnv(process.env.LIVEKIT_API_KEY);
  const apiSecret = cleanEnv(process.env.LIVEKIT_API_SECRET);
  const url = cleanEnv(process.env.LIVEKIT_URL);

  if (!apiKey || !apiSecret || !url) return false;
  if (
    apiKey.includes('your-') ||
    apiSecret.includes('your-') ||
    url.includes('your-project')
  ) {
    return false;
  }
  return true;
}

/**
 * Derives the canonical LiveKit room name from a verified card ID.
 */
export function getLivekitRoomName(cardId: string): string {
  return `duowish-card-${cardId}`;
}

export async function createLivekitParticipantToken(params: {
  cardId: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  userColor?: string;
}): Promise<{ token: string; serverUrl: string; roomName: string }> {
  const apiKey = cleanEnv(process.env.LIVEKIT_API_KEY);
  const apiSecret = cleanEnv(process.env.LIVEKIT_API_SECRET);
  const serverUrl = cleanEnv(process.env.LIVEKIT_URL);

  if (!apiKey || !apiSecret || !serverUrl) {
    throw new Error('LiveKit environment variables are not configured.');
  }

  const roomName = getLivekitRoomName(params.cardId);

  const at = new AccessToken(apiKey, apiSecret, {
    identity: params.userId,
    name: params.userName,
    ttl: '2h',
    metadata: JSON.stringify({
      avatar: params.userAvatar || '',
      color: params.userColor || '#B91C2B',
    }),
  });

  at.addGrant({
    roomJoin: true,
    room: roomName,
    canPublish: true,
    canSubscribe: true,
    canPublishData: true,
  });

  const token = await at.toJwt();
  return { token, serverUrl, roomName };
}
