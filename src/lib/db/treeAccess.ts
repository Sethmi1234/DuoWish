import mongoose from 'mongoose';
import { TreeRoom, type ITreeRoom } from './models/TreeRoom';
import { User } from './models/User';
import type { CollaboratorSummary } from '@/types/card';
import type { TreeRoomDTO } from '@/types/tree';

export function isValidObjectId(id: string): boolean {
  return mongoose.Types.ObjectId.isValid(id);
}

export async function assertTreeAccess(
  treeId: string,
  userId: string
): Promise<{ tree: ITreeRoom; isOwner: boolean } | null> {
  if (!isValidObjectId(treeId) || !isValidObjectId(userId)) {
    return null;
  }

  const tree = await TreeRoom.findById(treeId);
  if (!tree) return null;

  const isOwner = tree.ownerId.toString() === userId;
  const isCollaborator = tree.collaboratorIds.some(
    (cid) => cid.toString() === userId
  );

  if (!isOwner && !isCollaborator) {
    return null;
  }

  return { tree, isOwner };
}

export async function buildTreeDTO(tree: ITreeRoom): Promise<TreeRoomDTO> {
  const userDocs = await User.find({
    _id: { $in: [tree.ownerId, ...tree.collaboratorIds] },
  })
    .select('name email avatarUrl partnerColor')
    .lean();

  const userMap = new Map<string, CollaboratorSummary>();
  for (const u of userDocs) {
    const id = u._id.toString();
    userMap.set(id, {
      id,
      name: u.name,
      email: u.email,
      avatarUrl: u.avatarUrl || '',
      partnerColor: u.partnerColor || '#B91C2B',
      role: id === tree.ownerId.toString() ? 'owner' : 'editor',
    });
  }

  const owner = userMap.get(tree.ownerId.toString());
  const collaborators = tree.collaboratorIds
    .map((cid) => userMap.get(cid.toString()))
    .filter((u): u is CollaboratorSummary => Boolean(u));

  return {
    id: tree._id.toString(),
    title: tree.title,
    ownerId: tree.ownerId.toString(),
    collaboratorIds: tree.collaboratorIds.map((c) => c.toString()),
    owner,
    collaborators,
    roomId: tree.liveblocksRoomId,
    inviteToken: tree.inviteToken,
    treeSize: tree.treeSize,
    foliage: tree.foliage,
    lightsMode: tree.lightsMode,
    garlandMode: tree.garlandMode,
    sceneMode: tree.sceneMode,
    nightGlow: Boolean(tree.nightGlow),
    ornaments: (tree.ornaments || []).map((o) => ({
      id: o.id,
      ornamentType: o.ornamentType,
      x: o.x,
      y: o.y,
      scale: o.scale ?? 1,
      rotation: o.rotation ?? 0,
      note: o.note || '',
      placedById: o.placedById || '',
      placedByName: o.placedByName || 'Partner',
      placedByColor: o.placedByColor || '#B91C2B',
      placedAt: o.placedAt || tree.updatedAt.toISOString(),
    })),
    createdAt: tree.createdAt.toISOString(),
    updatedAt: tree.updatedAt.toISOString(),
  };
}
