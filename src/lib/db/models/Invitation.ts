import mongoose, { Schema, type Document, type Model } from 'mongoose';

export type InvitationStatus = 'pending' | 'accepted' | 'revoked' | 'expired';

export interface IInvitation extends Document {
  _id: mongoose.Types.ObjectId;
  token: string;
  cardId: mongoose.Types.ObjectId;
  roomId: string;
  createdBy: mongoose.Types.ObjectId;
  invitedEmail?: string;
  role: 'editor';
  status: InvitationStatus;
  acceptedBy?: mongoose.Types.ObjectId;
  acceptedAt?: Date;
  expiresAt: Date;
  maxUses: number;
  useCount: number;
  createdAt: Date;
  updatedAt: Date;
}

const InvitationSchema = new Schema<IInvitation>(
  {
    token: { type: String, required: true, unique: true, index: true },
    cardId: {
      type: Schema.Types.ObjectId,
      ref: 'Card',
      required: true,
      index: true,
    },
    roomId: { type: String, required: true },
    createdBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    invitedEmail: { type: String, lowercase: true, trim: true },
    role: { type: String, enum: ['editor'], default: 'editor' },
    status: {
      type: String,
      enum: ['pending', 'accepted', 'revoked', 'expired'],
      default: 'pending',
    },
    acceptedBy: { type: Schema.Types.ObjectId, ref: 'User' },
    acceptedAt: { type: Date },
    expiresAt: { type: Date, required: true },
    maxUses: { type: Number, default: 5 },
    useCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Invitation: Model<IInvitation> =
  mongoose.models.Invitation ||
  mongoose.model<IInvitation>('Invitation', InvitationSchema);
