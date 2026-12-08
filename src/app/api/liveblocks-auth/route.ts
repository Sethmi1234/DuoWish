import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth/auth';
import { connectDB } from '@/lib/db/mongodb';
import { assertCardAccess } from '@/lib/db/cardAccess';
import { getLiveblocksClient } from '@/lib/liveblocks/server';

export async function POST(req: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const liveblocks = getLiveblocksClient();
    if (!liveblocks) {
      return NextResponse.json(
        {
          error:
            'LIVEBLOCKS_SECRET_KEY is not configured. Add it to .env.local to enable real-time collaboration.',
        },
        { status: 503 }
      );
    }

    const body = await req.json().catch(() => ({}));
    const room = typeof body?.room === 'string' ? body.room : '';
    if (!room.startsWith('card:')) {
      return NextResponse.json(
        { error: 'Invalid Liveblocks room identifier' },
        { status: 400 }
      );
    }

    const cardId = room.replace('card:', '');
    await connectDB();

    const access = await assertCardAccess(cardId, session.user.id);
    if (!access) {
      return NextResponse.json(
        { error: 'Forbidden: you do not have access to this card room' },
        { status: 403 }
      );
    }

    const lbSession = liveblocks.prepareSession(session.user.id, {
      userInfo: {
        name: session.user.name || 'Partner',
        email: session.user.email || '',
        avatar: session.user.avatarUrl || '',
        color: session.user.partnerColor || '#7B2638',
      },
    });

    lbSession.allow(room, lbSession.FULL_ACCESS);

    const { status, body: authBody } = await lbSession.authorize();
    return new Response(authBody, {
      status,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('POST /api/liveblocks-auth error:', error);
    return NextResponse.json(
      { error: 'Liveblocks authentication failed' },
      { status: 500 }
    );
  }
}
