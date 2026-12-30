import mongoose, { Schema, type Document } from 'mongoose';
import type { JobDTO } from '@bridgebee/shared';

export interface JobDocument extends Omit<JobDTO, '_id'>, Document {}

const jobSchema = new Schema<JobDocument>(
  {
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    title: { type: String, required: true },
    department: { type: String, enum: ['IT', 'Finance & Business', 'Non-IT'], required: true },
    location: { type: String, required: true },
    employmentType: {
      type: String,
      enum: ['FULL_TIME', 'PART_TIME', 'INTERN', 'CONTRACT'],
      default: 'FULL_TIME',
    },
    experienceLevel: {
      type: String,
      enum: ['Fresher', '1-3 Years', '3-5 Years', '5+ Years'],
      required: true,
    },
    workMode: { type: String, enum: ['Onsite', 'Hybrid', 'Remote'], default: 'Hybrid' },
    summary: { type: String, required: true },
    responsibilities: [{ type: String }],
    requirements: [{ type: String }],
    published: { type: Boolean, default: true, index: true },
    closingDate: { type: String },
  },
  { timestamps: true },
);

export const Job = mongoose.models.Job || mongoose.model<JobDocument>('Job', jobSchema);
