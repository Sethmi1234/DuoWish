import mongoose, { Schema, type Document, type Model } from 'mongoose';

export interface ICardMessage extends Document {
  _id: mongoose.Types.ObjectId;
  cardId: mongoose.Types.ObjectId;
  senderId: mongoose.Types.ObjectId;
  senderName: string;
  senderColor: string;
  senderAvatar: string;
  text: string;
  kind: 'text' | 'system';
  createdAt: Date;
  updatedAt: Date;
}

const CardMessageSchema = new Schema<ICardMessage>(
  {
    cardId: {
      type: Schema.Types.ObjectId,
      ref: 'Card',
      required: true,
      index: true,
    },
    senderId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    senderName: { type: String, required: true, trim: true },
    senderColor: { type: String, default: '#B91C2B' },
    senderAvatar: { type: String, default: '' },
    text: { type: String, required: true, trim: true, maxlength: 1000 },
    kind: { type: String, enum: ['text', 'system'], default: 'text' },
  },
  { timestamps: true }
);

CardMessageSchema.index({ cardId: 1, createdAt: 1 });

export const CardMessage: Model<ICardMessage> =
  mongoose.models.CardMessage ||
  mongoose.model<ICardMessage>('CardMessage', CardMessageSchema);
