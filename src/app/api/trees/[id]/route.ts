import { NextResponse } from 'next/server';
import { z } from 'zod';
import { auth } from '@/lib/auth/auth';
import { connectDB } from '@/lib/db/mongodb';
import { assertTreeAccess, buildTreeDTO } from '@/lib/db/treeAccess';
import { TreeRoom } from '@/lib/db/models/TreeRoom';
import { isLiveblocksConfigured } from '@/lib/liveblocks/server';

const ornamentSchema = z.object({
  id: z.string().min(1),
  ornamentType: z.string().min(1),
  x: z.number().min(0).max(100),
  y: z.number().min(0).max(100),
  scale: z.number().min(0.5).max(2.2).default(1),
  rotation: z.number().default(0),
  note: z.string().max(180).optional().default(''),
  placedById: z.string().optional().default(''),
  placedByName: z.string().optional().default('Partner'),
  placedByColor: z.string().optional().default('#B91C2B'),
  placedAt: z.string().optional().default(() => new Date().toISOString()),
});

const patchTreeSchema = z.object({
  title: z.string().trim().min(1).max(120).optional(),
  treeSize: z.enum(['small', 'medium', 'big']).optional(),
  foliage: z.enum(['classic', 'frosted', 'golden']).optional(),
  lightsMode: z
    .enum(['off', 'warm-gold', 'multicolor', 'rose-gold'])
    .optional(),
  garlandMode: z
    .enum(['none', 'gold-beads', 'crimson-ribbon', 'frosted-berries'])
    .optional(),
  sceneMode: z
    .enum(['fireside', 'snowy-window', 'velvet-night'])
    .optional(),
  nightGlow: z.boolean().optional(),
  ornaments: z.array(ornamentSchema).max(150).optional(),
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

    const access = await assertTreeAccess(id, session.user.id);
    if (!access) {
      return NextResponse.json(
        { error: 'Tree room not found or access denied' },
        { status: 403 }
      );
    }

    const dto = await buildTreeDTO(access.tree);
    return NextResponse.json({
      tree: dto,
      isOwner: access.isOwner,
      liveblocksConfigured: isLiveblocksConfigured(),
    });
  } catch (error) {
    console.error('GET /api/trees/[id] error:', error);
    return NextResponse.json(
      { error: 'Failed to load tree room' },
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
    const rawBody = await req.json().catch(() => null);
    const parsed = patchTreeSchema.safeParse(rawBody);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid tree update' },
        { status: 400 }
      );
    }

    await connectDB();

    const access = await assertTreeAccess(id, session.user.id);
    if (!access) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const tree = access.tree;
    if (parsed.data.title !== undefined) tree.title = parsed.data.title;
    if (parsed.data.treeSize !== undefined) tree.treeSize = parsed.data.treeSize;
    if (parsed.data.foliage !== undefined) tree.foliage = parsed.data.foliage;
    if (parsed.data.lightsMode !== undefined) {
      tree.lightsMode = parsed.data.lightsMode;
    }
    if (parsed.data.garlandMode !== undefined) {
      tree.garlandMode = parsed.data.garlandMode;
    }
    if (parsed.data.sceneMode !== undefined) {
      tree.sceneMode = parsed.data.sceneMode;
    }
    if (parsed.data.nightGlow !== undefined) {
      tree.nightGlow = parsed.data.nightGlow;
    }
    if (parsed.data.ornaments !== undefined) {
      tree.ornaments = parsed.data.ornaments;
    }

    await tree.save();
    const dto = await buildTreeDTO(tree);
    return NextResponse.json({ tree: dto });
  } catch (error) {
    console.error('PATCH /api/trees/[id] error:', error);
    return NextResponse.json(
      { error: 'Failed to save tree room' },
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

    const access = await assertTreeAccess(id, session.user.id);
    if (!access || !access.isOwner) {
      return NextResponse.json(
        { error: 'Only the room creator can delete this tree room' },
        { status: 403 }
      );
    }

    await TreeRoom.findByIdAndDelete(access.tree._id);
    return NextResponse.json({ deleted: true });
  } catch (error) {
    console.error('DELETE /api/trees/[id] error:', error);
    return NextResponse.json(
      { error: 'Failed to delete tree room' },
      { status: 500 }
    );
  }
}
