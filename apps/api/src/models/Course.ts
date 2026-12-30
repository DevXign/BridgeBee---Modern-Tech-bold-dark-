import mongoose, { Schema, type Document } from 'mongoose';
import type { CourseDTO } from '@bridgebee/shared';

export interface CourseDocument extends Omit<CourseDTO, '_id'>, Document {}

const roadmapModuleSchema = new Schema(
  {
    phase: { type: String, enum: ['learn', 'build', 'practise', 'apply'], required: true },
    title: { type: String, required: true },
    topics: [{ type: String }],
  },
  { _id: false },
);

const courseSchema = new Schema<CourseDocument>(
  {
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    title: { type: String, required: true },
    shortTitle: { type: String, required: true },
    track: { type: String, enum: ['it', 'finance'], required: true, index: true },
    code: { type: String, required: true },
    tagline: { type: String, required: true },
    summary: { type: String, required: true },
    level: { type: String, enum: ['Beginner', 'Intermediate', 'Job-Ready'], required: true },
    format: { type: String, required: true },
    audience: [{ type: String }],
    tools: [{ type: String }],
    outcomes: [{ type: String }],
    roadmap: [roadmapModuleSchema],
    feeInr: { type: Number, default: null },
    feeNote: { type: String, default: 'Fee shared during counselling. Online checkout coming soon.' },
    razorpayEnabled: { type: Boolean, default: false },
    featured: { type: Boolean, default: false },
    bentoSpan: { type: String, enum: ['wide', 'tall', 'default'], default: 'default' },
    order: { type: Number, default: 0 },
    published: { type: Boolean, default: true, index: true },
    seoTitle: { type: String },
    seoDescription: { type: String },
  },
  { timestamps: true },
);

export const Course = mongoose.models.Course || mongoose.model<CourseDocument>('Course', courseSchema);
