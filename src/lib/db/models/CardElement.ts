import mongoose, { Schema, type Document, type Model } from 'mongoose';
import type {
  CardPage,
  ElementContent,
  ElementStyle,
  ElementType,
} from '@/types/card';

export interface ICardElement extends Document {
  _id: mongoose.Types.ObjectId;
  elementId: string;
  cardId: mongoose.Types.ObjectId;
  page: CardPage;
  type: ElementType;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  scaleX: number;
  scaleY: number;
  opacity: number;
  zIndex: number;
  locked: boolean;
  visible: boolean;
  style: ElementStyle;
  content: ElementContent;
  updatedBy?: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const CardElementSchema = new Schema<ICardElement>(
  {
    elementId: { type: String, required: true },
    cardId: {
      type: Schema.Types.ObjectId,
      ref: 'Card',
      required: true,
      index: true,
    },
    page: { type: String, enum: ['front', 'inside'], required: true },
    type: {
      type: String,
      enum: ['text', 'image', 'sticker', 'shape', 'frame', 'drawing'],
      required: true,
    },
    x: { type: Number, required: true, default: 100 },
    y: { type: Number, required: true, default: 100 },
    width: { type: Number, required: true, default: 200 },
    height: { type: Number, required: true, default: 80 },
    rotation: { type: Number, default: 0 },
    scaleX: { type: Number, default: 1 },
    scaleY: { type: Number, default: 1 },
    opacity: { type: Number, default: 1 },
    zIndex: { type: Number, default: 0 },
    locked: { type: Boolean, default: false },
    visible: { type: Boolean, default: true },
    style: { type: Schema.Types.Mixed, default: () => ({}) },
    content: { type: Schema.Types.Mixed, default: () => ({}) },
    updatedBy: { type: Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

CardElementSchema.index({ cardId: 1, elementId: 1 }, { unique: true });

export const CardElement: Model<ICardElement> =
  mongoose.models.CardElement ||
  mongoose.model<ICardElement>('CardElement', CardElementSchema);
