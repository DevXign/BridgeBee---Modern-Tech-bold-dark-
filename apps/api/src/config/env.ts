import path from 'path';
import dotenv from 'dotenv';

dotenv.config();

const isProd = process.env.NODE_ENV === 'production';

export const env = {
  nodeEnv: process.env.NODE_ENV ?? 'development',
  isProd,
  port: Number(process.env.PORT ?? 4000),
  clientOrigins: (process.env.CLIENT_ORIGIN ?? 'http://localhost:3000')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean),
  mongodbUri: process.env.MONGODB_URI ?? 'mongodb://127.0.0.1:27017/bridgebee',
  jwtSecret:
    process.env.JWT_SECRET ?? (isProd ? '' : 'dev-insecure-jwt-secret-change-me-32chars'),
  jwtExpiresIn: process.env.JWT_EXPIRES_IN ?? '12h',
  cookieDomain: process.env.COOKIE_DOMAIN || undefined,
  uploadDir: path.resolve(process.cwd(), process.env.UPLOAD_DIR ?? './storage/resumes'),
  maxResumeBytes: Number(process.env.MAX_RESUME_MB ?? 5) * 1024 * 1024,
  smtp: {
    host: process.env.SMTP_HOST ?? '',
    port: Number(process.env.SMTP_PORT ?? 587),
    secure: process.env.SMTP_SECURE === 'true',
    user: process.env.SMTP_USER ?? '',
    pass: process.env.SMTP_PASS ?? '',
    from: process.env.MAIL_FROM ?? 'BridgeBee <no-reply@bridgebee.com>',
    alertTo: process.env.ALERT_EMAIL_TO ?? 'info@BridgeBee.com',
  },
  turnstileSecret: process.env.TURNSTILE_SECRET_KEY ?? '',
  razorpayEnabled: process.env.RAZORPAY_ENABLED === 'true',
};

if (isProd && (!env.jwtSecret || env.jwtSecret.length < 24)) {
  throw new Error('JWT_SECRET must be set (min 24 chars) in production.');
}
