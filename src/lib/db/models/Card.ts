import mongoose, { Schema, type Document, type Model } from 'mongoose';
import type {
  BackgroundConfig,
  CoupleFeaturesData,
  OccasionType,
} from '@/types/card';

export interface ICard extends Document {
  _id: mongoose.Types.ObjectId;
  ownerId: mongoose.Types.ObjectId;
  collaboratorIds: mongoose.Types.ObjectId[];
  title: string;
  occasion: OccasionType;
  category: string;
  templateId?: string | null;
  canvasWidth: number;
  canvasHeight: number;
  frontDesign: {
    background: BackgroundConfig;
    elementOrder: string[];
  };
  insideDesign: {
    background: BackgroundConfig;
    elementOrder: string[];
  };
  coupleFeatures: CoupleFeaturesData;
  thumbnailUrl?: string;
  roomId: string;
  version: number;
  lastEditedBy?: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const BackgroundSchema = new Schema<BackgroundConfig>(
  {
    type: { type: String, enum: ['solid', 'gradient'], default: 'solid' },
    color: { type: String, default: '#FFF9F0' },
    gradientTo: { type: String },
    gradientAngle: { type: Number, default: 135 },
    pattern: {
      type: String,
      enum: ['none', 'snowflakes', 'stars', 'dots', 'botanical'],
      default: 'none',
    },
    patternOpacity: { type: Number, default: 0.14 },
  },
  { _id: false }
);

const CardSchema = new Schema<ICard>(
  {
    ownerId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    collaboratorIds: {
      type: [Schema.Types.ObjectId],
      ref: 'User',
      default: [],
      index: true,
    },
    title: { type: String, required: true, trim: true, maxlength: 120 },
    occasion: {
      type: String,
      enum: ['christmas', 'birthday', 'anniversary', 'valentines', 'wedding', 'other'],
      default: 'christmas',
      index: true,
    },
    category: { type: String, default: 'romantic' },
    templateId: { type: String, default: null },
    canvasWidth: { type: Number, default: 800 },
    canvasHeight: { type: Number, default: 800 },
    frontDesign: {
      background: { type: BackgroundSchema, default: () => ({ type: 'solid', color: '#174C3B', pattern: 'none', patternOpacity: 0.14 }) },
      elementOrder: { type: [String], default: [] },
    },
    insideDesign: {
      background: { type: BackgroundSchema, default: () => ({ type: 'solid', color: '#FFF9F0', pattern: 'none', patternOpacity: 0.14 }) },
      elementOrder: { type: [String], default: [] },
    },
    coupleFeatures: {
      secretMessage: {
        enabled: { type: Boolean, default: true },
        title: { type: String, default: 'A Secret Note For You' },
        message: {
          type: String,
          default: 'No matter how many miles are between us this winter, you are my favorite place to be.',
        },
        hint: { type: String, default: 'Tap the wax seal to reveal my heart' },
        senderName: { type: String, default: 'With all my love' },
      },
      envelope: {
        enabled: { type: Boolean, default: true },
        envelopeColor: { type: String, default: '#7B2638' },
        liningColor: { type: String, default: '#D6AD65' },
        waxSealText: { type: String, default: 'CT' },
        recipientName: { type: String, default: 'To My Favorite Person' },
        senderNames: { type: String, default: 'Made Together on CardTogether' },
      },
      wishes: {
        type: [
          {
            id: { type: String, required: true },
            authorId: { type: String, required: true },
            authorName: { type: String, required: true },
            text: { type: String, required: true },
            createdAt: { type: String, required: true },
          },
        ],
        default: [],
      },
      memories: {
        type: [
          {
            id: { type: String, required: true },
            imageUrl: { type: String, required: true },
            caption: { type: String, default: '' },
            dateLabel: { type: String, default: '' },
            addedByName: { type: String, default: '' },
            createdAt: { type: String, required: true },
          },
        ],
        default: [],
      },
    },
    thumbnailUrl: { type: String, default: '' },
    roomId: { type: String, required: true, unique: true },
    version: { type: Number, default: 1 },
    lastEditedBy: { type: Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

export const Card: Model<ICard> =
  mongoose.models.Card || mongoose.model<ICard>('Card', CardSchema);
