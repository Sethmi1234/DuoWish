import mongoose from 'mongoose';
import { Card, type ICard } from './models/Card';
import { CardElement, type ICardElement } from './models/CardElement';
import { User } from './models/User';
import type { CanvasElement, CardDocumentDTO, CollaboratorSummary } from '@/types/card';

export function isValidObjectId(id: string): boolean {
  return mongoose.Types.ObjectId.isValid(id);
}

export async function assertCardAccess(
  cardId: string,
  userId: string
): Promise<{ card: ICard; isOwner: boolean } | null> {
  if (!isValidObjectId(cardId) || !isValidObjectId(userId)) {
    return null;
  }

  const card = await Card.findById(cardId);
  if (!card) return null;

  const isOwner = card.ownerId.toString() === userId;
  const isCollaborator = card.collaboratorIds.some(
    (cid) => cid.toString() === userId
  );

  if (!isOwner && !isCollaborator) {
    return null;
  }

  return { card, isOwner };
}

export function serializeElement(doc: ICardElement): CanvasElement {
  return {
    elementId: doc.elementId,
    page: doc.page,
    type: doc.type,
    x: doc.x,
    y: doc.y,
    width: doc.width,
    height: doc.height,
    rotation: doc.rotation ?? 0,
    scaleX: doc.scaleX ?? 1,
    scaleY: doc.scaleY ?? 1,
    opacity: doc.opacity ?? 1,
    zIndex: doc.zIndex ?? 0,
    locked: Boolean(doc.locked),
    visible: doc.visible !== false,
    style: doc.style ?? {},
    content: doc.content ?? {},
  };
}

export async function buildCardDTO(card: ICard): Promise<CardDocumentDTO> {
  const [elements, userDocs] = await Promise.all([
    CardElement.find({ cardId: card._id }).sort({ zIndex: 1 }).lean<ICardElement[]>(),
    User.find({
      _id: { $in: [card.ownerId, ...card.collaboratorIds] },
    })
      .select('name email avatarUrl partnerColor')
      .lean(),
  ]);

  const userMap = new Map<string, CollaboratorSummary>();
  for (const u of userDocs) {
    const id = u._id.toString();
    userMap.set(id, {
      id,
      name: u.name,
      email: u.email,
      avatarUrl: u.avatarUrl || '',
      partnerColor: u.partnerColor || '#7B2638',
      role: id === card.ownerId.toString() ? 'owner' : 'editor',
    });
  }

  const owner = userMap.get(card.ownerId.toString());
  const collaborators = card.collaboratorIds
    .map((cid) => userMap.get(cid.toString()))
    .filter((u): u is CollaboratorSummary => Boolean(u));

  return {
    id: card._id.toString(),
    ownerId: card.ownerId.toString(),
    collaboratorIds: card.collaboratorIds.map((c) => c.toString()),
    owner,
    collaborators,
    title: card.title,
    occasion: card.occasion,
    category: card.category,
    templateId: card.templateId ?? null,
    canvasWidth: card.canvasWidth,
    canvasHeight: card.canvasHeight,
    frontDesign: {
      background: card.frontDesign.background,
      elementOrder: card.frontDesign.elementOrder ?? [],
    },
    insideDesign: {
      background: card.insideDesign.background,
      elementOrder: card.insideDesign.elementOrder ?? [],
    },
    elements: elements.map(serializeElement),
    coupleFeatures: card.coupleFeatures,
    thumbnailUrl: card.thumbnailUrl || '',
    roomId: card.roomId,
    version: card.version ?? 1,
    createdAt: card.createdAt.toISOString(),
    updatedAt: card.updatedAt.toISOString(),
  };
}
