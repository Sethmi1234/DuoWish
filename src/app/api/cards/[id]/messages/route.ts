import { NextResponse } from 'next/server';
import { z } from 'zod';
import { auth } from '@/lib/auth/auth';
import { connectDB } from '@/lib/db/mongodb';
import { assertCardAccess } from '@/lib/db/cardAccess';
import { CardMessage, type ICardMessage } from '@/lib/db/models/CardMessage';
import type { RoomChatMessage } from '@/types/call';

const createMessageSchema = z.object({
  text: z.string().trim().min(1, 'Message cannot be empty').max(1000),
  kind: z.enum(['text', 'system']).optional(),
});

function serializeMessage(doc: ICardMessage): RoomChatMessage {
  return {
    id: doc._id.toString(),
    cardId: doc.cardId.toString(),
    senderId: doc.senderId.toString(),
    senderName: doc.senderName,
    senderColor: doc.senderColor || '#B91C2B',
    senderAvatar: doc.senderAvatar || '',
    text: doc.text,
    kind: doc.kind === 'system' ? 'system' : 'text',
    createdAt: doc.createdAt.toISOString(),
  };
}

export async function GET(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await context.params;
    await connectDB();

    const access = await assertCardAccess(id, session.user.id);
    if (!access) {
      return NextResponse.json(
        { error: 'Forbidden: you do not have access to this card room' },
        { status: 403 }
      );
    }

    const latestDesc = await CardMessage.find({ cardId: access.card._id })
      .sort({ createdAt: -1 })
      .limit(100)
      .lean<ICardMessage[]>();

    const messages = latestDesc.reverse().map(serializeMessage);
    return NextResponse.json({ messages });
  } catch (error) {
    console.error('GET /api/cards/[id]/messages error:', error);
    return NextResponse.json(
      { error: 'Failed to load chat messages' },
      { status: 500 }
    );
  }
}

export async function POST(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await context.params;
    const rawBody = await req.json().catch(() => null);
    const parsed = createMessageSchema.safeParse(rawBody);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid message' },
        { status: 400 }
      );
    }

    await connectDB();

    const access = await assertCardAccess(id, session.user.id);
    if (!access) {
      return NextResponse.json(
        { error: 'Forbidden: you do not have access to this card room' },
        { status: 403 }
      );
    }

    const created = await CardMessage.create({
      cardId: access.card._id,
      senderId: session.user.id,
      senderName: session.user.name || 'Partner',
      senderColor: session.user.partnerColor || '#B91C2B',
      senderAvatar: session.user.avatarUrl || '',
      text: parsed.data.text,
      kind: parsed.data.kind ?? 'text',
    });

    return NextResponse.json(
      { message: serializeMessage(created) },
      { status: 201 }
    );
  } catch (error) {
    console.error('POST /api/cards/[id]/messages error:', error);
    return NextResponse.json(
      { error: 'Failed to send chat message' },
      { status: 500 }
    );
  }
}
