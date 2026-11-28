import mongoose from 'mongoose';

const subscriberSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    discountCode: { type: String, default: 'WELCOME10' },
    source: { type: String, default: 'landing_page_newsletter' },
    isActive: { type: Boolean, default: true }
  },
  { timestamps: true }
);

export const Subscriber = mongoose.models.Subscriber || mongoose.model('Subscriber', subscriberSchema);
