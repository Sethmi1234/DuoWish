import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db/mongodb';
import { Invitation } from '@/lib/db/models/Invitation';
import { Card } from '@/lib/db/models/Card';
import { User } from '@/lib/db/models/User';

export async function GET(
  _req: Request,
  context: { params: Promise<{ token: string }> }
) {
  try {
    const { token } = await context.params;
    await connectDB();

    const invitation = await Invitation.findOne({ token }).lean();
    if (!invitation) {
      return NextResponse.json(
        { error: 'Invitation link not found.' },
        { status: 404 }
      );
    }

    const isExpired =
      invitation.expiresAt.getTime() < Date.now() ||
      invitation.status === 'expired';
    const isRevoked = invitation.status === 'revoked';
    const isMaxed = invitation.useCount >= invitation.maxUses;

    const [card, inviter] = await Promise.all([
      Card.findById(invitation.cardId)
        .select('title occasion category')
        .lean(),
      User.findById(invitation.createdBy)
        .select('name avatarUrl partnerColor')
        .lean(),
    ]);

    if (!card) {
      return NextResponse.json(
        { error: 'The card for this invitation no longer exists.' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      invitation: {
        status: isRevoked
          ? 'revoked'
          : isExpired
            ? 'expired'
            : isMaxed
              ? 'maxed'
              : 'valid',
        expiresAt: invitation.expiresAt,
        cardId: card._id.toString(),
        cardTitle: card.title,
        occasion: card.occasion,
        hostName: inviter?.name || 'Your Partner',
        hostAvatarUrl: inviter?.avatarUrl || '',
      },
    });
  } catch (error) {
    console.error('GET /api/invitations/[token] error:', error);
    return NextResponse.json(
      { error: 'Failed to validate invitation' },
      { status: 500 }
    );
  }
}
