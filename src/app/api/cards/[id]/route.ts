import { NextResponse } from 'next/server';
import mongoose from 'mongoose';
import { z } from 'zod';
import { auth } from '@/lib/auth/auth';
import { connectDB } from '@/lib/db/mongodb';
import { assertCardAccess, buildCardDTO } from '@/lib/db/cardAccess';
import { Card } from '@/lib/db/models/Card';
import { CardElement } from '@/lib/db/models/CardElement';
import { CollaborationRoom } from '@/lib/db/models/CollaborationRoom';
import { Invitation } from '@/lib/db/models/Invitation';
import { isLiveblocksConfigured } from '@/lib/liveblocks/server';

const backgroundSchema = z.object({
  type: z.enum(['solid', 'gradient']),
  color: z.string(),
  gradientTo: z.string().optional(),
  gradientAngle: z.number().optional(),
  pattern: z.enum(['none', 'snowflakes', 'stars', 'dots', 'botanical']).optional(),
  patternOpacity: z.number().optional(),
});

const elementSchema = z.object({
  elementId: z.string().min(1),
  page: z.enum(['front', 'inside']),
  type: z.enum(['text', 'image', 'sticker', 'shape', 'frame', 'drawing']),
  x: z.number(),
  y: z.number(),
  width: z.number(),
  height: z.number(),
  rotation: z.number().default(0),
  scaleX: z.number().default(1),
  scaleY: z.number().default(1),
  opacity: z.number().min(0).max(1).default(1),
  zIndex: z.number().default(0),
  locked: z.boolean().default(false),
  visible: z.boolean().default(true),
  style: z.record(z.any()).default({}),
  content: z.record(z.any()).default({}),
});

const patchCardSchema = z.object({
  title: z.string().trim().min(1).max(120).optional(),
  thumbnailUrl: z.string().optional(),
  frontDesign: z
    .object({
      background: backgroundSchema,
      elementOrder: z.array(z.string()),
    })
    .optional(),
  insideDesign: z
    .object({
      background: backgroundSchema,
      elementOrder: z.array(z.string()),
    })
    .optional(),
  elements: z.array(elementSchema).optional(),
  coupleFeatures: z
    .object({
      secretMessage: z.object({
        enabled: z.boolean(),
        title: z.string(),
        message: z.string(),
        hint: z.string(),
        senderName: z.string(),
      }),
      envelope: z.object({
        enabled: z.boolean(),
        envelopeColor: z.string(),
        liningColor: z.string(),
        waxSealText: z.string(),
        recipientName: z.string(),
        senderNames: z.string(),
      }),
      wishes: z.array(
        z.object({
          id: z.string(),
          authorId: z.string(),
          authorName: z.string(),
          text: z.string(),
          createdAt: z.string(),
        })
      ),
      memories: z.array(
        z.object({
          id: z.string(),
          imageUrl: z.string(),
          caption: z.string(),
          dateLabel: z.string().optional(),
          addedByName: z.string(),
          createdAt: z.string(),
        })
      ),
    })
    .optional(),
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
      return NextResponse.json(
        { error: 'Card not found or access denied' },
        { status: 403 }
      );
    }

    const dto = await buildCardDTO(access.card);
    return NextResponse.json({
      card: dto,
      isOwner: access.isOwner,
      liveblocksConfigured: isLiveblocksConfigured(),
    });
  } catch (error) {
    console.error('GET /api/cards/[id] error:', error);
    return NextResponse.json(
      { error: 'Failed to load card' },
      { status: 500 }
    );
  }
}

export async function PATCH(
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
      return NextResponse.json(
        { error: 'Card not found or access denied' },
        { status: 403 }
      );
    }

    const body = await req.json();
    const parsed = patchCardSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid card update' },
        { status: 400 }
      );
    }

    const card = access.card;
    const editorId = new mongoose.Types.ObjectId(session.user.id);

    if (parsed.data.title !== undefined) card.title = parsed.data.title;
    if (parsed.data.thumbnailUrl !== undefined) {
      card.thumbnailUrl = parsed.data.thumbnailUrl;
    }
    if (parsed.data.frontDesign) card.frontDesign = parsed.data.frontDesign;
    if (parsed.data.insideDesign) card.insideDesign = parsed.data.insideDesign;
    if (parsed.data.coupleFeatures) {
      card.coupleFeatures = parsed.data.coupleFeatures;
    }
    card.version = (card.version ?? 1) + 1;
    card.lastEditedBy = editorId;

    await card.save();

    if (parsed.data.elements) {
      const incomingIds = parsed.data.elements.map((e) => e.elementId);

      // Remove elements no longer in the design
      await CardElement.deleteMany({
        cardId: card._id,
        elementId: { $nin: incomingIds },
      });

      if (parsed.data.elements.length > 0) {
        const bulkOps = parsed.data.elements.map((el) => ({
          updateOne: {
            filter: { cardId: card._id, elementId: el.elementId },
            update: {
              $set: {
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
                updatedBy: editorId,
              },
            },
            upsert: true,
          },
        }));
        await CardElement.bulkWrite(bulkOps);
      }
    }

    // Touch lastSeenAt for participant in room
    await CollaborationRoom.updateOne(
      { cardId: card._id, 'participants.userId': editorId },
      { $set: { 'participants.$.lastSeenAt': new Date() } }
    );

    return NextResponse.json({
      ok: true,
      version: card.version,
      updatedAt: card.updatedAt.toISOString(),
    });
  } catch (error) {
    console.error('PATCH /api/cards/[id] error:', error);
    return NextResponse.json(
      { error: 'Failed to save card' },
      { status: 500 }
    );
  }
}

export async function DELETE(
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
      return NextResponse.json({ error: 'Card not found' }, { status: 404 });
    }
    if (!access.isOwner) {
      return NextResponse.json(
        { error: 'Only the card owner can delete this card.' },
        { status: 403 }
      );
    }

    await Promise.all([
      Card.deleteOne({ _id: access.card._id }),
      CardElement.deleteMany({ cardId: access.card._id }),
      CollaborationRoom.deleteOne({ cardId: access.card._id }),
      Invitation.deleteMany({ cardId: access.card._id }),
    ]);

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('DELETE /api/cards/[id] error:', error);
    return NextResponse.json(
      { error: 'Failed to delete card' },
      { status: 500 }
    );
  }
}
