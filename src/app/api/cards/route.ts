import { NextResponse } from 'next/server';
import mongoose from 'mongoose';
import { z } from 'zod';
import { auth } from '@/lib/auth/auth';
import { connectDB } from '@/lib/db/mongodb';
import { Card } from '@/lib/db/models/Card';
import { CardElement } from '@/lib/db/models/CardElement';
import { CollaborationRoom } from '@/lib/db/models/CollaborationRoom';
import { buildCardDTO } from '@/lib/db/cardAccess';
import { getTemplateById } from '@/lib/templates';
import { generateElementId } from '@/lib/utils';

const createCardSchema = z.object({
  title: z.string().trim().min(1).max(120).optional(),
  occasion: z
    .enum(['christmas', 'birthday', 'anniversary', 'valentines', 'wedding', 'other'])
    .optional(),
  templateId: z.string().nullable().optional(),
});

export async function GET(req: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();

    const { searchParams } = new URL(req.url);
    const q = searchParams.get('q')?.trim() || '';
    const occasion = searchParams.get('occasion') || '';
    const userObjId = new mongoose.Types.ObjectId(session.user.id);

    const baseFilter: Record<string, unknown> = {
      $or: [{ ownerId: userObjId }, { collaboratorIds: userObjId }],
    };

    if (q) {
      baseFilter.title = { $regex: q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), $options: 'i' };
    }
    if (occasion && occasion !== 'all') {
      baseFilter.occasion = occasion;
    }

    const cards = await Card.find(baseFilter).sort({ updatedAt: -1 }).lean();

    const dtos = await Promise.all(
      cards.map(async (c) => {
        const hydrated = await Card.findById(c._id);
        return hydrated ? buildCardDTO(hydrated) : null;
      })
    );

    const validCards = dtos.filter((d): d is NonNullable<typeof d> => Boolean(d));
    const myDesigns = validCards.filter((c) => c.ownerId === session.user.id);
    const sharedWithMe = validCards.filter((c) => c.ownerId !== session.user.id);

    return NextResponse.json({
      cards: validCards,
      myDesigns,
      sharedWithMe,
    });
  } catch (error) {
    console.error('GET /api/cards error:', error);
    return NextResponse.json(
      { error: 'Failed to load cards' },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json().catch(() => ({}));
    const parsed = createCardSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid card input' },
        { status: 400 }
      );
    }

    await connectDB();

    const template = getTemplateById(parsed.data.templateId);
    const cardObjectId = new mongoose.Types.ObjectId();
    const roomId = `card:${cardObjectId.toString()}`;
    const ownerObjectId = new mongoose.Types.ObjectId(session.user.id);

    const frontElementsToCreate = (template?.frontElements ?? []).map((el, idx) => ({
      ...el,
      elementId: generateElementId('el'),
      cardId: cardObjectId,
      page: 'front' as const,
      zIndex: idx + 1,
      updatedBy: ownerObjectId,
    }));

    const insideElementsToCreate = (template?.insideElements ?? []).map((el, idx) => ({
      ...el,
      elementId: generateElementId('el'),
      cardId: cardObjectId,
      page: 'inside' as const,
      zIndex: idx + 1,
      updatedBy: ownerObjectId,
    }));

    const allElements = [...frontElementsToCreate, ...insideElementsToCreate];

    const defaultEnvelope = {
      enabled: true,
      envelopeColor: '#7B2638',
      liningColor: '#D6AD65',
      waxSealText: 'LOVE',
      recipientName: 'To My Favorite Person',
      senderNames: session.user.name || 'CardTogether',
      ...(template?.defaultCoupleFeatures?.envelope ?? {}),
    };

    const defaultSecretMessage = {
      enabled: true,
      title: 'A Secret Note For You',
      message:
        'Thank you for every laugh, every quiet moment, and every holiday memory we share.',
      hint: 'Tap the crimson wax seal to reveal',
      senderName: session.user.name || 'With Love',
      ...(template?.defaultCoupleFeatures?.secretMessage ?? {}),
    };

    const card = await Card.create({
      _id: cardObjectId,
      ownerId: ownerObjectId,
      collaboratorIds: [],
      title:
        parsed.data.title ||
        template?.name ||
        'Untitled Christmas Card',
      occasion: parsed.data.occasion || template?.occasion || 'christmas',
      category: template?.category || 'romantic',
      templateId: template?.id || null,
      canvasWidth: template?.canvasWidth || 800,
      canvasHeight: template?.canvasHeight || 800,
      frontDesign: {
        background: template?.frontBackground ?? {
          type: 'solid',
          color: '#FFF9F0',
          pattern: 'none',
          patternOpacity: 0.12,
        },
        elementOrder: frontElementsToCreate.map((e) => e.elementId),
      },
      insideDesign: {
        background: template?.insideBackground ?? {
          type: 'solid',
          color: '#FFF9F0',
          pattern: 'none',
          patternOpacity: 0.12,
        },
        elementOrder: insideElementsToCreate.map((e) => e.elementId),
      },
      coupleFeatures: {
        secretMessage: defaultSecretMessage,
        envelope: defaultEnvelope,
        wishes: [],
        memories: [],
      },
      roomId,
      version: 1,
      lastEditedBy: ownerObjectId,
    });

    if (allElements.length > 0) {
      await CardElement.insertMany(allElements);
    }

    await CollaborationRoom.create({
      roomId,
      cardId: cardObjectId,
      hostId: ownerObjectId,
      participants: [
        {
          userId: ownerObjectId,
          role: 'owner',
          joinedAt: new Date(),
          lastSeenAt: new Date(),
          color: session.user.partnerColor || '#7B2638',
        },
      ],
      isActive: true,
    });

    const dto = await buildCardDTO(card);
    return NextResponse.json({ card: dto }, { status: 201 });
  } catch (error) {
    console.error('POST /api/cards error:', error);
    return NextResponse.json(
      { error: 'Failed to create card' },
      { status: 500 }
    );
  }
}
