import crypto from 'crypto';
import type { NextFunction, Request, Response } from 'express';
import rateLimit from 'express-rate-limit';
import { env } from '../config/env';

export const publicFormLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 15,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many submissions. Please try again in a few minutes.' },
});

export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many login attempts. Please try again later.' },
});

export const apiLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 180,
  standardHeaders: true,
  legacyHeaders: false,
});

export function hashIp(ip: string | undefined): string {
  return crypto.createHash('sha256').update(`${ip ?? 'unknown'}:${env.jwtSecret}`).digest('hex').slice(0, 16);
}

/**
 * Checks honeypot field, minimum human fill time, and optional Cloudflare Turnstile token.
 */
export async function verifySpamGuard(payload: {
  website?: string;
  startedAt?: number;
  captchaToken?: string;
}): Promise<{ ok: true } | { ok: false; reason: string; silent?: boolean }> {
  // Honeypot tripped — silently accept to avoid tipping off bots
  if (payload.website && payload.website.trim().length > 0) {
    return { ok: false, reason: 'honeypot', silent: true };
  }

  // Fill time under 1.5 seconds suggests automated submission
  if (typeof payload.startedAt === 'number' && Number.isFinite(payload.startedAt)) {
    const elapsed = Date.now() - payload.startedAt;
    if (elapsed >= 0 && elapsed < 1500) {
      return { ok: false, reason: 'Please take a moment to review your details and submit again.' };
    }
  }

  // Optional Cloudflare Turnstile verification when secret key is configured
  if (env.turnstileSecret) {
    if (!payload.captchaToken) {
      return { ok: false, reason: 'Verification check is required.' };
    }
    try {
      const params = new URLSearchParams({
        secret: env.turnstileSecret,
        response: payload.captchaToken,
      });
      const resp = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: params,
      });
      const data = (await resp.json()) as { success?: boolean };
      if (!data.success) {
        return { ok: false, reason: 'Anti-spam verification failed. Please retry.' };
      }
    } catch {
      return { ok: false, reason: 'Could not verify anti-spam challenge right now.' };
    }
  }

  return { ok: true };
}

export function asyncHandler(
  fn: (req: Request, res: Response, next: NextFunction) => Promise<void>,
) {
  return (req: Request, res: Response, next: NextFunction): void => {
    void fn(req, res, next).catch(next);
  };
}
