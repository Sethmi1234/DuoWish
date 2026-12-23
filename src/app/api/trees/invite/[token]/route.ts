import { NextResponse } from 'next/server';
import mongoose from 'mongoose';
import { auth } from '@/lib/auth/auth';
import { connectDB } from '@/lib/db/mongodb';
import { TreeRoom } from '@/lib/db/models/TreeRoom';
import { User } from '@/lib/db/models/User';

export async function GET(
  _req: Request,
  context: { params: Promise<{ token: string }> }
) {
  try {
    const { token } = await context.params;
    if (!token) {
      return NextResponse.json({ error: 'Invalid invite token' }, { status: 400 });
    }

    await connectDB();
    const tree = await TreeRoom.findOne({ inviteToken: token }).lean();
    if (!tree) {
      return NextResponse.json(
        { error: 'This Christmas tree invitation was not found.' },
        { status: 404 }
      );
    }

    const owner = await User.findById(tree.ownerId)
      .select('name avatarUrl partnerColor')
      .lean();

    return NextResponse.json({
      invite: {
        treeId: tree._id.toString(),
        title: tree.title,
        treeSize: tree.treeSize,
        foliage: tree.foliage,
        ornamentCount: tree.ornaments?.length || 0,
        ownerName: owner?.name || 'Your Partner',
        ownerAvatar: owner?.avatarUrl || '',
        ownerColor: owner?.partnerColor || '#B91C2B',
      },
    });
  } catch (error) {
    console.error('GET /api/trees/invite/[token] error:', error);
    return NextResponse.json(
      { error: 'Failed to load tree invitation' },
      { status: 500 }
    );
  }
}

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

    const tree = await TreeRoom.findOne({ inviteToken: token });
    if (!tree) {
      return NextResponse.json(
        { error: 'Tree room invitation not found' },
        { status: 404 }
      );
    }

    const userId = session.user.id;
    const isOwner = tree.ownerId.toString() === userId;
    const alreadyCollaborator = tree.collaboratorIds.some(
      (cid) => cid.toString() === userId
    );

    if (!isOwner && !alreadyCollaborator) {
      tree.collaboratorIds.push(new mongoose.Types.ObjectId(userId));
      await tree.save();
    }

    return NextResponse.json({
      treeId: tree._id.toString(),
      joined: true,
    });
  } catch (error) {
    console.error('POST /api/trees/invite/[token] error:', error);
    return NextResponse.json(
      { error: 'Failed to join Christmas tree room' },
      { status: 500 }
    );
  }
}
