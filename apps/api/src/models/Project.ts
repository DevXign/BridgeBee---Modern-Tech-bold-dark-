import mongoose, { Schema, type Document } from 'mongoose';
import type { ProjectDTO } from '@bridgebee/shared';

export interface ProjectDocument extends Omit<ProjectDTO, '_id'>, Document {}

const projectSchema = new Schema<ProjectDocument>(
  {
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    title: { type: String, required: true },
    track: { type: String, enum: ['it', 'finance'], required: true, index: true },
    courseSlug: { type: String, required: true, index: true },
    type: { type: String, enum: ['Live Project', 'Case Study'], required: true },
    summary: { type: String, required: true },
    stack: [{ type: String }],
    deliverables: [{ type: String }],
    published: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true },
);

export const Project = mongoose.models.Project || mongoose.model<ProjectDocument>('Project', projectSchema);
