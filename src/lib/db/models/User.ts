import mongoose, { Schema, type Document, type Model } from 'mongoose';

export interface UploadedPhotoMeta {
  url: string;
  publicId: string;
  name: string;
  width: number;
  height: number;
  uploadedAt: Date;
}

export interface IUser extends Document {
  _id: mongoose.Types.ObjectId;
  name: string;
  email: string;
  passwordHash: string;
  avatarUrl?: string;
  bio?: string;
  partnerColor: string;
  uploadedPhotos: UploadedPhotoMeta[];
  createdAt: Date;
  updatedAt: Date;
}

const UploadedPhotoSchema = new Schema<UploadedPhotoMeta>(
  {
    url: { type: String, required: true },
    publicId: { type: String, required: true },
    name: { type: String, default: 'Photo' },
    width: { type: Number, default: 800 },
    height: { type: Number, default: 800 },
    uploadedAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const UserSchema = new Schema<IUser>(
  {
    name: { type: String, required: true, trim: true, maxlength: 80 },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    passwordHash: { type: String, required: true },
    avatarUrl: { type: String, default: '' },
    bio: { type: String, default: '', maxlength: 240 },
    partnerColor: { type: String, default: '#7B2638' },
    uploadedPhotos: { type: [UploadedPhotoSchema], default: [] },
  },
  { timestamps: true }
);

export const User: Model<IUser> =
  mongoose.models.User || mongoose.model<IUser>('User', UserSchema);
