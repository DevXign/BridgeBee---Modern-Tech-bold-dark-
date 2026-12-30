import mongoose from 'mongoose';
import { env } from './env';

let connected = false;

export async function connectDb(): Promise<boolean> {
  if (connected && mongoose.connection.readyState === 1) return true;
  try {
    await mongoose.connect(env.mongodbUri, {
      serverSelectionTimeoutMS: 5000,
    });
    connected = true;
    console.log('[api] Connected to MongoDB');
    return true;
  } catch (err) {
    console.error('[api] MongoDB connection failed:', (err as Error).message);
    return false;
  }
}

export function isDbConnected(): boolean {
  return mongoose.connection.readyState === 1;
}
