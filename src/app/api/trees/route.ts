import { NextResponse } from 'next/server';
import mongoose from 'mongoose';
import { nanoid } from 'nanoid';
import { z } from 'zod';
import { auth } from '@/lib/auth/auth';
import { connectDB } from '@/lib/db/mongodb';
import { TreeRoom } from '@/lib/db/models/TreeRoom';
import { buildTreeDTO } from '@/lib/db/treeAccess';

const createTreeSchema = z.object({
  title: z.string().trim().min(1).max(120).optional(),
  treeSize: z.enum(['small', 'medium', 'big']).default('medium'),
  foliage: z.enum(['classic', 'frosted', 'golden']).default('classic'),
  lightsMode: z
    .enum(['off', 'warm-gold', 'multicolor', 'rose-gold'])
    .default('warm-gold'),
  garlandMode: z
    .enum(['none', 'gold-beads', 'crimson-ribbon', 'frosted-berries'])
    .default('gold-beads'),
  sceneMode: z
    .enum(['fireside', 'snowy-window', 'velvet-night'])
    .default('fireside'),
});

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();

    const userObjectId = new mongoose.Types.ObjectId(session.user.id);
    const docs = await TreeRoom.find({
      $or: [{ ownerId: userObjectId }, { collaboratorIds: userObjectId }],
    })
      .sort({ updatedAt: -1 })
      .limit(50);

    const trees = await Promise.all(docs.map((d) => buildTreeDTO(d)));
    return NextResponse.json({ trees });
  } catch (error) {
    console.error('GET /api/trees error:', error);
    return NextResponse.json(
      { error: 'Failed to load Christmas tree rooms' },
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

    const rawBody = await req.json().catch(() => ({}));
    const parsed = createTreeSchema.safeParse(rawBody);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid tree settings' },
        { status: 400 }
      );
    }

    await connectDB();

    const treeId = new mongoose.Types.ObjectId();
    const roomId = `tree:${treeId.toString()}`;
    const inviteToken = nanoid(22);

    const created = await TreeRoom.create({
      _id: treeId,
      title: parsed.data.title || 'Our Christmas Tree ♡',
      ownerId: new mongoose.Types.ObjectId(session.user.id),
      collaboratorIds: [],
      liveblocksRoomId: roomId,
      inviteToken,
      treeSize: parsed.data.treeSize,
      foliage: parsed.data.foliage,
      lightsMode: parsed.data.lightsMode,
      garlandMode: parsed.data.garlandMode,
      sceneMode: parsed.data.sceneMode,
      nightGlow: false,
      ornaments: [],
    });

    const dto = await buildTreeDTO(created);
    return NextResponse.json({ tree: dto }, { status: 201 });
  } catch (error) {
    console.error('POST /api/trees error:', error);
    return NextResponse.json(
      { error: 'Failed to create Christmas tree room' },
      { status: 500 }
    );
  }
}
