import mongoose, { Schema, type Document } from 'mongoose';
import type { BlogPostDTO } from '@bridgebee/shared';

export interface BlogPostDocument extends Omit<BlogPostDTO, '_id'>, Document {}

const blogPostSchema = new Schema<BlogPostDocument>(
  {
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    title: { type: String, required: true },
    excerpt: { type: String, required: true },
    category: {
      type: String,
      enum: ['IT Careers', 'Finance Careers', 'Interview Prep', 'Hiring Insights'],
      required: true,
    },
    tags: [{ type: String }],
    readingTime: { type: String, default: '4 min read' },
    content: [{ type: String, required: true }],
    published: { type: Boolean, default: true, index: true },
    publishedAt: { type: String, required: true },
    seoTitle: { type: String },
    seoDescription: { type: String },
  },
  { timestamps: true },
);

export const BlogPost =
  mongoose.models.BlogPost || mongoose.model<BlogPostDocument>('BlogPost', blogPostSchema);
