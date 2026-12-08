import { NextResponse } from 'next/server';
import mongoose from 'mongoose';
import { auth } from '@/lib/auth/auth';
import { connectDB } from '@/lib/db/mongodb';
import { Invitation } from '@/lib/db/models/Invitation';
import { Card } from '@/lib/db/models/Card';
import { CollaborationRoom } from '@/lib/db/models/CollaborationRoom';

export async function POST(
  _req: Request,
  context: { params: Promise<{ token: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { token } = await context.params;
    await connectDB();

    const invitation = await Invitation.findOne({ token });
    if (!invitation) {
      return NextResponse.json(
        { error: 'Invitation not found.' },
        { status: 404 }
      );
    }

    if (invitation.status === 'revoked') {
      return NextResponse.json(
        { error: 'This invitation link has been revoked.' },
        { status: 410 }
      );
    }

    if (invitation.expiresAt.getTime() < Date.now()) {
      invitation.status = 'expired';
      await invitation.save();
      return NextResponse.json(
        { error: 'This invitation link has expired.' },
        { status: 410 }
      );
    }

    if (invitation.useCount >= invitation.maxUses) {
      return NextResponse.json(
        { error: 'This invitation link has reached its maximum number of uses.' },
        { status: 410 }
      );
    }

    const card = await Card.findById(invitation.cardId);
    if (!card) {
      return NextResponse.json(
        { error: 'The card no longer exists.' },
        { status: 404 }
      );
    }

    const userObjId = new mongoose.Types.ObjectId(session.user.id);
    const alreadyOwner = card.ownerId.toString() === session.user.id;
    const alreadyCollab = card.collaboratorIds.some(
      (cid) => cid.toString() === session.user.id
    );

    if (!alreadyOwner && !alreadyCollab) {
      card.collaboratorIds.push(userObjId);
      await card.save();
    }

    const room = await CollaborationRoom.findOne({ cardId: card._id });
    if (room) {
      const existsInRoom = room.participants.some(
        (p) => p.userId.toString() === session.user.id
      );
      if (!existsInRoom) {
        room.participants.push({
          userId: userObjId,
          role: alreadyOwner ? 'owner' : 'editor',
          joinedAt: new Date(),
          lastSeenAt: new Date(),
          color: session.user.partnerColor || '#174C3B',
        });
        await room.save();
      }
    }

    invitation.useCount += 1;
    invitation.status = 'accepted';
    invitation.acceptedBy = userObjId;
    invitation.acceptedAt = new Date();
    await invitation.save();

    return NextResponse.json({
      ok: true,
      cardId: card._id.toString(),
    });
  } catch (error) {
    console.error('POST /api/invitations/[token]/accept error:', error);
    return NextResponse.json(
      { error: 'Failed to join collaboration room' },
      { status: 500 }
    );
  }
}
