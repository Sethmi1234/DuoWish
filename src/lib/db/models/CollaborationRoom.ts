import mongoose, { Schema, type Document, type Model } from 'mongoose';

export interface RoomParticipant {
  userId: mongoose.Types.ObjectId;
  role: 'owner' | 'editor';
  joinedAt: Date;
  lastSeenAt: Date;
  color: string;
}

export interface ICollaborationRoom extends Document {
  _id: mongoose.Types.ObjectId;
  roomId: string;
  cardId: mongoose.Types.ObjectId;
  hostId: mongoose.Types.ObjectId;
  participants: RoomParticipant[];
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ParticipantSchema = new Schema<RoomParticipant>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    role: { type: String, enum: ['owner', 'editor'], default: 'editor' },
    joinedAt: { type: Date, default: Date.now },
    lastSeenAt: { type: Date, default: Date.now },
    color: { type: String, default: '#7B2638' },
  },
  { _id: false }
);

const CollaborationRoomSchema = new Schema<ICollaborationRoom>(
  {
    roomId: { type: String, required: true, unique: true, index: true },
    cardId: {
      type: Schema.Types.ObjectId,
      ref: 'Card',
      required: true,
      unique: true,
    },
    hostId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    participants: { type: [ParticipantSchema], default: [] },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const CollaborationRoom: Model<ICollaborationRoom> =
  mongoose.models.CollaborationRoom ||
  mongoose.model<ICollaborationRoom>(
    'CollaborationRoom',
    CollaborationRoomSchema
  );
