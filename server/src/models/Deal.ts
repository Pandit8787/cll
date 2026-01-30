import mongoose, { Schema, Document } from 'mongoose';

export interface IDeal extends Document {
  title: string;
  description: string;
  partnerName: string;
  partnerLogo: string;
  discountDetails: string;
  category: string;
  link: string;
  isLocked: boolean;
  eligibility: string;
}

const DealSchema: Schema = new Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  partnerName: { type: String, required: true },
  partnerLogo: { type: String, required: true }, // URL or path
  discountDetails: { type: String, required: true },
  category: { type: String, required: true }, // e.g., "Cloud", "Marketing", "Analytics"
  link: { type: String, required: true },
  isLocked: { type: Boolean, default: false },
  eligibility: { type: String, required: true },
}, {
  timestamps: true,
});

export default mongoose.model<IDeal>('Deal', DealSchema);
