import mongoose, { Schema, type Document } from 'mongoose';
import type { LeadStatus, LeadType, ResumeMeta, UtmPayload } from '@bridgebee/shared';

export interface LeadDocument extends Document {
  type: LeadType;
  status: LeadStatus;
  name: string;
  email: string;
  phone: string;
  courseInterest?: string;
  profileType?: string;
  companyName?: string;
  roleHiring?: string;
  hiringVolume?: string;
  jobId?: string;
  jobTitle?: string;
  experience?: string;
  portfolioUrl?: string;
  message?: string;
  resume?: ResumeMeta;
  utm?: UtmPayload;
  consentGiven: boolean;
  notes?: string;
  ipHash?: string;
  createdAt: Date;
  updatedAt: Date;
}

const resumeSchema = new Schema<ResumeMeta>(
  {
    storedName: { type: String, required: true },
    originalName: { type: String, required: true },
    mimeType: { type: String, required: true },
    sizeBytes: { type: Number, required: true },
  },
  { _id: false },
);

const utmSchema = new Schema<UtmPayload>(
  {
    utm_source: String,
    utm_medium: String,
    utm_campaign: String,
    utm_term: String,
    utm_content: String,
    landingPage: String,
    referrer: String,
  },
  { _id: false },
);

const leadSchema = new Schema<LeadDocument>(
  {
    type: { type: String, enum: ['enquiry', 'hiring', 'application'], required: true, index: true },
    status: {
      type: String,
      enum: ['new', 'contacted', 'qualified', 'closed'],
      default: 'new',
      index: true,
    },
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    courseInterest: String,
    profileType: String,
    companyName: String,
    roleHiring: String,
    hiringVolume: String,
    jobId: String,
    jobTitle: String,
    experience: String,
    portfolioUrl: String,
    message: String,
    resume: resumeSchema,
    utm: utmSchema,
    consentGiven: { type: Boolean, required: true },
    notes: { type: String, default: '' },
    ipHash: String,
  },
  { timestamps: true },
);

export const Lead = mongoose.models.Lead || mongoose.model<LeadDocument>('Lead', leadSchema);
