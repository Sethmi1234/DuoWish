import crypto from 'crypto';
import { NextResponse } from 'next/server';
import mongoose from 'mongoose';
import { z } from 'zod';
import { auth } from '@/lib/auth/auth';
import { connectDB } from '@/lib/db/mongodb';
import { assertCardAccess } from '@/lib/db/cardAccess';
import { Invitation } from '@/lib/db/models/Invitation';
import { CollaborationRoom } from '@/lib/db/models/CollaborationRoom';
import { User } from '@/lib/db/models/User';

const createInviteSchema = z.object({
  invitedEmail: z.string().email().optional().or(z.literal('')),
  expiresInDays: z.number().min(1).max(30).optional(),
});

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
      return NextResponse.json({ error: 'Access denied' }, { status: 403 });
    }

    const [invitations, room] = await Promise.all([
      Invitation.find({
        cardId: access.card._id,
        status: { $in: ['pending', 'accepted'] },
      })
        .sort({ createdAt: -1 })
        .lean(),
      CollaborationRoom.findOne({ cardId: access.card._id }).lean(),
    ]);

    const participantIds = (room?.participants ?? []).map((p) => p.userId);
    const users = await User.find({ _id: { $in: participantIds } })
      .select('name email avatarUrl partnerColor')
      .lean();
    const userMap = new Map(users.map((u) => [u._id.toString(), u]));

    const participants = (room?.participants ?? []).map((p) => {
      const u = userMap.get(p.userId.toString());
      return {
        userId: p.userId.toString(),
        role: p.role,
        joinedAt: p.joinedAt,
        lastSeenAt: p.lastSeenAt,
        color: p.color,
        name: u?.name || 'Partner',
        email: u?.email || '',
        avatarUrl: u?.avatarUrl || '',
      };
    });

    return NextResponse.json({
      invitations: invitations.map((inv) => ({
        id: inv._id.toString(),
        token: inv.token,
        invitedEmail: inv.invitedEmail || '',
        status: inv.status,
        expiresAt: inv.expiresAt,
        useCount: inv.useCount,
        maxUses: inv.maxUses,
        createdAt: inv.createdAt,
      })),
      participants,
    });
  } catch (error) {
    console.error('GET /api/cards/[id]/invitations error:', error);
    return NextResponse.json(
      { error: 'Failed to load invitations' },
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
    await connectDB();

    const access = await assertCardAccess(id, session.user.id);
    if (!access) {
      return NextResponse.json({ error: 'Access denied' }, { status: 403 });
    }

    const body = await req.json().catch(() => ({}));
    const parsed = createInviteSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Invalid invitation parameters' },
        { status: 400 }
      );
    }

    const token = crypto.randomBytes(32).toString('hex');
    const days = parsed.data.expiresInDays ?? 7;
    const expiresAt = new Date(Date.now() + days * 24 * 60 * 60 * 1000);

    const invitation = await Invitation.create({
      token,
      cardId: access.card._id,
      roomId: access.card.roomId,
      createdBy: new mongoose.Types.ObjectId(session.user.id),
      invitedEmail: parsed.data.invitedEmail?.trim().toLowerCase() || undefined,
      role: 'editor',
      status: 'pending',
      expiresAt,
      maxUses: 5,
      useCount: 0,
    });

    const origin =
      req.headers.get('origin') ||
      process.env.NEXT_PUBLIC_APP_URL ||
      'http://localhost:3000';

    return NextResponse.json(
      {
        invitation: {
          id: invitation._id.toString(),
          token: invitation.token,
          status: invitation.status,
          expiresAt: invitation.expiresAt,
          inviteUrl: `${origin}/invite/${invitation.token}`,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('POST /api/cards/[id]/invitations error:', error);
    return NextResponse.json(
      { error: 'Failed to create invitation link' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await context.params;
    const { searchParams } = new URL(req.url);
    const invitationId = searchParams.get('invitationId');
    if (!invitationId || !mongoose.Types.ObjectId.isValid(invitationId)) {
      return NextResponse.json(
        { error: 'Invalid invitation ID' },
        { status: 400 }
      );
    }

    await connectDB();

    const access = await assertCardAccess(id, session.user.id);
    if (!access) {
      return NextResponse.json({ error: 'Access denied' }, { status: 403 });
    }

    const invitation = await Invitation.findOne({
      _id: invitationId,
      cardId: access.card._id,
    });

    if (!invitation) {
      return NextResponse.json(
        { error: 'Invitation not found' },
        { status: 404 }
      );
    }

    if (
      !access.isOwner &&
      invitation.createdBy.toString() !== session.user.id
    ) {
      return NextResponse.json(
        { error: 'Only the owner or creator can revoke this invitation' },
        { status: 403 }
      );
    }

    invitation.status = 'revoked';
    await invitation.save();

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('DELETE /api/cards/[id]/invitations error:', error);
    return NextResponse.json(
      { error: 'Failed to revoke invitation' },
      { status: 500 }
    );
  }
}
