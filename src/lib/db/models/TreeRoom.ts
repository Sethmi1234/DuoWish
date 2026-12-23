import mongoose, { Schema, type Document, type Model } from 'mongoose';
import type {
  TreeFoliage,
  TreeGarlandMode,
  TreeLightsMode,
  TreeOrnamentItem,
  TreeSceneMode,
  TreeSize,
} from '@/types/tree';

export interface ITreeRoom extends Document {
  _id: mongoose.Types.ObjectId;
  title: string;
  ownerId: mongoose.Types.ObjectId;
  collaboratorIds: mongoose.Types.ObjectId[];
  liveblocksRoomId: string;
  inviteToken: string;
  treeSize: TreeSize;
  foliage: TreeFoliage;
  lightsMode: TreeLightsMode;
  garlandMode: TreeGarlandMode;
  sceneMode: TreeSceneMode;
  nightGlow: boolean;
  ornaments: TreeOrnamentItem[];
  createdAt: Date;
  updatedAt: Date;
}

const TreeOrnamentSchema = new Schema<TreeOrnamentItem>(
  {
    id: { type: String, required: true },
    ornamentType: { type: String, required: true },
    x: { type: Number, required: true, min: 0, max: 100 },
    y: { type: Number, required: true, min: 0, max: 100 },
    scale: { type: Number, default: 1, min: 0.5, max: 2.2 },
    rotation: { type: Number, default: 0 },
    note: { type: String, default: '', maxlength: 180 },
    placedById: { type: String, default: '' },
    placedByName: { type: String, default: 'Partner' },
    placedByColor: { type: String, default: '#B91C2B' },
    placedAt: { type: String, default: () => new Date().toISOString() },
  },
  { _id: false }
);

const TreeRoomSchema = new Schema<ITreeRoom>(
  {
    title: { type: String, required: true, trim: true, maxlength: 120 },
    ownerId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    collaboratorIds: [{ type: Schema.Types.ObjectId, ref: 'User' }],
    liveblocksRoomId: { type: String, required: true, unique: true },
    inviteToken: { type: String, required: true, unique: true, index: true },
    treeSize: {
      type: String,
      enum: ['small', 'medium', 'big'],
      default: 'medium',
    },
    foliage: {
      type: String,
      enum: ['classic', 'frosted', 'golden'],
      default: 'classic',
    },
    lightsMode: {
      type: String,
      enum: ['off', 'warm-gold', 'multicolor', 'rose-gold'],
      default: 'warm-gold',
    },
    garlandMode: {
      type: String,
      enum: ['none', 'gold-beads', 'crimson-ribbon', 'frosted-berries'],
      default: 'gold-beads',
    },
    sceneMode: {
      type: String,
      enum: ['fireside', 'snowy-window', 'velvet-night'],
      default: 'fireside',
    },
    nightGlow: { type: Boolean, default: false },
    ornaments: { type: [TreeOrnamentSchema], default: () => [] },
  },
  { timestamps: true }
);

TreeRoomSchema.index({ collaboratorIds: 1 });

export const TreeRoom: Model<ITreeRoom> =
  mongoose.models.TreeRoom ||
  mongoose.model<ITreeRoom>('TreeRoom', TreeRoomSchema);
