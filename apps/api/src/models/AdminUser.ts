import mongoose, { Schema, type Document } from 'mongoose';

export interface AdminUserDocument extends Document {
  email: string;
  name: string;
  passwordHash: string;
  role: 'admin';
  lastLoginAt?: Date;
}

const adminUserSchema = new Schema<AdminUserDocument>(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    name: { type: String, required: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ['admin'], default: 'admin' },
    lastLoginAt: Date,
  },
  { timestamps: true },
);

export const AdminUser =
  mongoose.models.AdminUser || mongoose.model<AdminUserDocument>('AdminUser', adminUserSchema);
