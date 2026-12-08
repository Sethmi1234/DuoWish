import { NextResponse } from 'next/server';
import mongoose from 'mongoose';
import { auth } from '@/lib/auth/auth';
import { connectDB } from '@/lib/db/mongodb';
import { Card } from '@/lib/db/models/Card';
import { getLiveblocksClient } from '@/lib/liveblocks/server';

export async function POST(req: Request) {
  try {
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

    const [session, body] = await Promise.all([
      auth(),
      req.json().catch(() => ({})),
      connectDB(),
    ]);

    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const room = typeof body?.room === 'string' ? body.room : '';
    if (!room.startsWith('card:')) {
      return NextResponse.json(
        { error: 'Invalid Liveblocks room identifier' },
        { status: 400 }
      );
    }

    const cardId = room.replace('card:', '');
    if (
      !mongoose.Types.ObjectId.isValid(cardId) ||
      !mongoose.Types.ObjectId.isValid(session.user.id)
    ) {
      return NextResponse.json(
        { error: 'Forbidden: invalid card or user identifier' },
        { status: 403 }
      );
    }

    const card = await Card.findById(cardId)
      .select('ownerId collaboratorIds')
      .lean();

    if (!card) {
      return NextResponse.json(
        { error: 'Forbidden: card not found' },
        { status: 403 }
      );
    }

    const userId = session.user.id;
    const isOwner = card.ownerId.toString() === userId;
    const isCollaborator = card.collaboratorIds.some(
      (cid) => cid.toString() === userId
    );

    if (!isOwner && !isCollaborator) {
      return NextResponse.json(
        { error: 'Forbidden: you do not have access to this card room' },
        { status: 403 }
      );
    }

    const lbSession = liveblocks.prepareSession(userId, {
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
