import bcrypt from 'bcryptjs';
import { Router } from 'express';
import { loginSchema } from '@bridgebee/shared';
import { env } from '../config/env';
import { isDbConnected } from '../config/db';
import { AdminUser } from '../models';
import {
  AUTH_COOKIE_NAME,
  type AuthenticatedRequest,
  requireAdmin,
  signAdminToken,
} from '../middleware/auth';
import { asyncHandler, authLimiter } from '../middleware/security';

export const authRouter = Router();

authRouter.post(
  '/login',
  authLimiter,
  asyncHandler(async (req, res) => {
    const parsed = loginSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Enter a valid email and password.' });
      return;
    }

    if (!isDbConnected()) {
      res.status(503).json({ error: 'Database is not connected. Configure MONGODB_URI and run seed.' });
      return;
    }

    const email = parsed.data.email.toLowerCase();
    const user = await AdminUser.findOne({ email });
    if (!user) {
      res.status(401).json({ error: 'Invalid credentials.' });
      return;
    }

    const match = await bcrypt.compare(parsed.data.password, user.passwordHash);
    if (!match) {
      res.status(401).json({ error: 'Invalid credentials.' });
      return;
    }

    user.lastLoginAt = new Date();
    await user.save();

    const token = signAdminToken({
      sub: String(user._id),
      email: user.email,
      name: user.name,
      role: 'admin',
    });

    res.cookie(AUTH_COOKIE_NAME, token, {
      httpOnly: true,
      secure: env.isProd,
      sameSite: env.isProd ? 'strict' : 'lax',
      domain: env.cookieDomain,
      maxAge: 12 * 60 * 60 * 1000,
      path: '/',
    });

    res.json({
      user: {
        id: String(user._id),
        email: user.email,
        name: user.name,
        role: user.role,
      },
    });
  }),
);

authRouter.post('/logout', (_req, res) => {
  res.clearCookie(AUTH_COOKIE_NAME, {
    httpOnly: true,
    secure: env.isProd,
    sameSite: env.isProd ? 'strict' : 'lax',
    domain: env.cookieDomain,
    path: '/',
  });
  res.json({ ok: true });
});

authRouter.get('/me', requireAdmin, (req: AuthenticatedRequest, res) => {
  res.json({
    user: {
      id: req.admin!.sub,
      email: req.admin!.email,
      name: req.admin!.name,
      role: req.admin!.role,
    },
  });
});
