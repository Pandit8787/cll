import mongoose, { Schema, Document } from 'mongoose';

export interface IClaim extends Document {
  user: mongoose.Types.ObjectId;
  deal: mongoose.Types.ObjectId;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: Date;
}

const ClaimSchema: Schema = new Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  deal: { type: mongoose.Schema.Types.ObjectId, ref: 'Deal', required: true },
  status: { 
    type: String, 
    enum: ['pending', 'approved', 'rejected'], 
    default: 'approved' // Auto-approve for this MVP unless complex logic needed
  },
}, {
  timestamps: true,
});

// Prevent double claiming
ClaimSchema.index({ user: 1, deal: 1 }, { unique: true });

export default mongoose.model<IClaim>('Claim', ClaimSchema);
