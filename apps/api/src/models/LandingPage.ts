import mongoose, { Schema, type Document } from 'mongoose';
import type { LandingPageDTO } from '@bridgebee/shared';

export interface LandingPageDocument extends Omit<LandingPageDTO, '_id'>, Document {}

const landingPageSchema = new Schema<LandingPageDocument>(
  {
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    badge: { type: String, required: true },
    headline: { type: String, required: true },
    subheadline: { type: String, required: true },
    track: { type: String, enum: ['it', 'finance', 'placement'], required: true },
    courseSlug: { type: String },
    highlights: [{ type: String }],
    ctaLabel: { type: String, default: 'Enquire Now' },
    seoTitle: { type: String, required: true },
    seoDescription: { type: String, required: true },
    published: { type: Boolean, default: true, index: true },
  },
  { timestamps: true },
);

export const LandingPage =
  mongoose.models.LandingPage ||
  mongoose.model<LandingPageDocument>('LandingPage', landingPageSchema);
