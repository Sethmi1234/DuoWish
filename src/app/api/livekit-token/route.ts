import { NextResponse } from 'next/server';
import { z } from 'zod';
import { auth } from '@/lib/auth/auth';
import { connectDB } from '@/lib/db/mongodb';
import { assertCardAccess } from '@/lib/db/cardAccess';
import {
  createLivekitParticipantToken,
  isLivekitConfigured,
  isMaskedSecret,
} from '@/lib/livekit/server';

const tokenRequestSchema = z.object({
  cardId: z.string().trim().min(1, 'Card ID is required'),
});

export async function POST(req: Request) {
  try {
    if (!isLivekitConfigured()) {
      return NextResponse.json(
        {
          error:
            'LiveKit is not configured yet. Add LIVEKIT_API_KEY, LIVEKIT_API_SECRET, and LIVEKIT_URL to .env.local to enable audio & video calls.',
        },
        { status: 503 }
      );
    }

    if (isMaskedSecret(process.env.LIVEKIT_API_SECRET || '')) {
      return NextResponse.json(
        {
          error:
            'LIVEKIT_API_SECRET contains masked bullet dots (••••) instead of the real secret. In LiveKit Cloud → Settings → Keys, click "Add New Key" and copy the real API Key and API Secret.',
        },
        { status: 503 }
      );
    }

    const [session, rawBody] = await Promise.all([
      auth(),
      req.json().catch(() => null),
    ]);

    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const parsed = tokenRequestSchema.safeParse(rawBody);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid request payload' },
        { status: 400 }
      );
    }

    await connectDB();

    const access = await assertCardAccess(parsed.data.cardId, session.user.id);
    if (!access) {
      return NextResponse.json(
        { error: 'Forbidden: you do not have access to this card room' },
        { status: 403 }
      );
    }

    const verifiedCardId = access.card._id.toString();
    const userName = session.user.name || 'Partner';

    const { token, serverUrl, roomName } = await createLivekitParticipantToken({
      cardId: verifiedCardId,
      userId: session.user.id,
      userName,
      userAvatar: session.user.avatarUrl || '',
      userColor: session.user.partnerColor || '#B91C2B',
    });

    return NextResponse.json({
      token,
      serverUrl,
      roomName,
      identity: session.user.id,
      name: userName,
    });
  } catch (error) {
    console.error('POST /api/livekit-token error:', error);
    return NextResponse.json(
      { error: 'Failed to generate LiveKit access token' },
      { status: 500 }
    );
  }
}
