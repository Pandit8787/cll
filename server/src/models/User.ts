import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
  name: string;
  email: string;
  password?: string;
  startupName?: string;
  isVerified: boolean;
  createdAt: Date;
}

const UserSchema: Schema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  startupName: { type: String },
  isVerified: { type: Boolean, default: false }, // Simulating verification for locked deals
}, {
  timestamps: true,
});

export default mongoose.model<IUser>('User', UserSchema);
