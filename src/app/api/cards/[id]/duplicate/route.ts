import { NextResponse } from 'next/server';
import mongoose from 'mongoose';
import { auth } from '@/lib/auth/auth';
import { connectDB } from '@/lib/db/mongodb';
import { assertCardAccess, buildCardDTO } from '@/lib/db/cardAccess';
import { Card } from '@/lib/db/models/Card';
import { CardElement } from '@/lib/db/models/CardElement';
import { CollaborationRoom } from '@/lib/db/models/CollaborationRoom';
import { generateElementId } from '@/lib/utils';

export async function POST(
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
        { error: 'Card not found or access denied' },
        { status: 403 }
      );
    }

    const source = access.card;
    const newCardId = new mongoose.Types.ObjectId();
    const newRoomId = `card:${newCardId.toString()}`;
    const ownerObjId = new mongoose.Types.ObjectId(session.user.id);

    const sourceElements = await CardElement.find({ cardId: source._id }).lean();
    const idMap = new Map<string, string>();

    const clonedElements = sourceElements.map((el) => {
      const nextId = generateElementId('el');
      idMap.set(el.elementId, nextId);
      return {
        elementId: nextId,
        cardId: newCardId,
        page: el.page,
        type: el.type,
        x: el.x,
        y: el.y,
        width: el.width,
        height: el.height,
        rotation: el.rotation,
        scaleX: el.scaleX,
        scaleY: el.scaleY,
        opacity: el.opacity,
        zIndex: el.zIndex,
        locked: el.locked,
        visible: el.visible,
        style: el.style,
        content: el.content,
        updatedBy: ownerObjId,
      };
    });

    const newCard = await Card.create({
      _id: newCardId,
      ownerId: ownerObjId,
      collaboratorIds: [],
      title: `${source.title} (Copy)`,
      occasion: source.occasion,
      category: source.category,
      templateId: source.templateId,
      canvasWidth: source.canvasWidth,
      canvasHeight: source.canvasHeight,
      frontDesign: {
        background: source.frontDesign.background,
        elementOrder: source.frontDesign.elementOrder
          .map((eid) => idMap.get(eid))
          .filter((x): x is string => Boolean(x)),
      },
      insideDesign: {
        background: source.insideDesign.background,
        elementOrder: source.insideDesign.elementOrder
          .map((eid) => idMap.get(eid))
          .filter((x): x is string => Boolean(x)),
      },
      coupleFeatures: source.coupleFeatures,
      roomId: newRoomId,
      version: 1,
      lastEditedBy: ownerObjId,
    });

    if (clonedElements.length > 0) {
      await CardElement.insertMany(clonedElements);
    }

    await CollaborationRoom.create({
      roomId: newRoomId,
      cardId: newCardId,
      hostId: ownerObjId,
      participants: [
        {
          userId: ownerObjId,
          role: 'owner',
          joinedAt: new Date(),
          lastSeenAt: new Date(),
          color: session.user.partnerColor || '#7B2638',
        },
      ],
      isActive: true,
    });

    const dto = await buildCardDTO(newCard);
    return NextResponse.json({ card: dto }, { status: 201 });
  } catch (error) {
    console.error('POST /api/cards/[id]/duplicate error:', error);
    return NextResponse.json(
      { error: 'Failed to duplicate card' },
      { status: 500 }
    );
  }
}
