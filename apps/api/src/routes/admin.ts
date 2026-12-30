import fs from 'fs';
import { Router } from 'express';
import type { Model } from 'mongoose';
import type { ZodTypeAny } from 'zod';
import {
  blogInputSchema,
  courseInputSchema,
  jobInputSchema,
  landingPageInputSchema,
  leadUpdateSchema,
  projectInputSchema,
} from '@bridgebee/shared';
import { isDbConnected } from '../config/db';
import type { LeadDocument } from '../models/Lead';
import { BlogPost, Course, Job, LandingPage, Lead, Project } from '../models';
import { requireAdmin } from '../middleware/auth';
import { asyncHandler } from '../middleware/security';
import { resolveSafeResumePath } from '../services/upload';

export const adminRouter = Router();

adminRouter.use(requireAdmin);

adminRouter.use((_req, res, next) => {
  if (!isDbConnected()) {
    res.status(503).json({ error: 'Database is not connected.' });
    return;
  }
  next();
});

adminRouter.get(
  '/overview',
  asyncHandler(async (_req, res) => {
    const [courses, projects, jobs, blog, landing, totalLeads, newLeads, enquiries, hiring, applications] =
      await Promise.all([
        Course.countDocuments(),
        Project.countDocuments(),
        Job.countDocuments(),
        BlogPost.countDocuments(),
        LandingPage.countDocuments(),
        Lead.countDocuments(),
        Lead.countDocuments({ status: 'new' }),
        Lead.countDocuments({ type: 'enquiry' }),
        Lead.countDocuments({ type: 'hiring' }),
        Lead.countDocuments({ type: 'application' }),
      ]);
    res.json({
      counts: {
        courses,
        projects,
        jobs,
        blog,
        landing,
        leads: { total: totalLeads, new: newLeads, enquiries, hiring, applications },
      },
    });
  }),
);

// Leads management
adminRouter.get(
  '/leads',
  asyncHandler(async (req, res) => {
    const filter: Record<string, unknown> = {};
    const type = req.query.type as string | undefined;
    const status = req.query.status as string | undefined;
    if (type && ['enquiry', 'hiring', 'application'].includes(type)) filter.type = type;
    if (status && ['new', 'contacted', 'qualified', 'closed'].includes(status)) filter.status = status;

    const items = await Lead.find(filter).sort({ createdAt: -1 }).limit(500).lean();
    res.json({ items });
  }),
);

adminRouter.patch(
  '/leads/:id',
  asyncHandler(async (req, res) => {
    const parsed = leadUpdateSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Invalid lead update payload.' });
      return;
    }
    const item = await Lead.findByIdAndUpdate(req.params.id, { $set: parsed.data }, { new: true }).lean();
    if (!item) {
      res.status(404).json({ error: 'Lead not found' });
      return;
    }
    res.json({ item });
  }),
);

adminRouter.delete(
  '/leads/:id',
  asyncHandler(async (req, res) => {
    const item = (await Lead.findByIdAndDelete(req.params.id).lean()) as LeadDocument | null;
    if (!item) {
      res.status(404).json({ error: 'Lead not found' });
      return;
    }
    if (item.resume?.storedName) {
      const safePath = resolveSafeResumePath(item.resume.storedName);
      if (safePath) {
        fs.promises.unlink(safePath).catch(() => {});
      }
    }
    res.json({ ok: true });
  }),
);

adminRouter.get(
  '/leads/:id/resume',
  asyncHandler(async (req, res) => {
    const lead = (await Lead.findById(req.params.id).lean()) as LeadDocument | null;
    if (!lead || !lead.resume?.storedName) {
      res.status(404).json({ error: 'Resume not found' });
      return;
    }

    const safePath = resolveSafeResumePath(lead.resume.storedName);
    if (!safePath || !fs.existsSync(safePath)) {
      res.status(404).json({ error: 'Resume file unavailable on server' });
      return;
    }

    res.setHeader('Content-Type', lead.resume.mimeType);
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Cache-Control', 'private, no-store');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="${lead.resume.originalName.replace(/"/g, '')}"`,
    );
    fs.createReadStream(safePath).pipe(res);
  }),
);

function csvCell(value: unknown): string {
  const str = String(value ?? '');
  const safe = /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
  return `"${safe.replace(/"/g, '""')}"`;
}

adminRouter.get(
  '/leads/export/csv',
  asyncHandler(async (_req, res) => {
    const leads = (await Lead.find().sort({ createdAt: -1 }).limit(1000).lean()) as unknown as LeadDocument[];
    const header = [
      'Type',
      'Status',
      'Name',
      'Email',
      'Phone',
      'Interest / Role / Company',
      'Profile / Exp',
      'UTM Source',
      'UTM Campaign',
      'Created At',
    ];
    const rows = leads.map((l) => [
      csvCell(l.type),
      csvCell(l.status),
      csvCell(l.name),
      csvCell(l.email),
      csvCell(l.phone),
      csvCell(l.courseInterest || l.jobTitle || l.companyName || ''),
      csvCell(l.profileType || l.experience || l.hiringVolume || ''),
      csvCell(l.utm?.utm_source || ''),
      csvCell(l.utm?.utm_campaign || ''),
      csvCell(l.createdAt ? new Date(l.createdAt).toISOString() : ''),
    ]);
    const csv = [header.map(csvCell).join(','), ...rows.map((r) => r.join(','))].join('\n');
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="bridgebee-leads.csv"');
    res.send(csv);
  }),
);

// Helper to mount typed CRUD routes
function registerCrud(
  pathName: string,
  model: Model<any>,
  schema: ZodTypeAny,
  defaultSort: Record<string, 1 | -1>,
) {
  adminRouter.get(
    `/${pathName}`,
    asyncHandler(async (_req, res) => {
      const items = await model.find().sort(defaultSort).lean();
      res.json({ items });
    }),
  );

  adminRouter.post(
    `/${pathName}`,
    asyncHandler(async (req, res) => {
      const parsed = schema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({ error: 'Validation failed', issues: parsed.error.flatten().fieldErrors });
        return;
      }
      const item = await model.create(parsed.data);
      res.status(201).json({ item });
    }),
  );

  adminRouter.put(
    `/${pathName}/:id`,
    asyncHandler(async (req, res) => {
      const parsed = schema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({ error: 'Validation failed', issues: parsed.error.flatten().fieldErrors });
        return;
      }
      const item = await model.findByIdAndUpdate(req.params.id, { $set: parsed.data }, { new: true }).lean();
      if (!item) {
        res.status(404).json({ error: 'Item not found' });
        return;
      }
      res.json({ item });
    }),
  );

  adminRouter.delete(
    `/${pathName}/:id`,
    asyncHandler(async (req, res) => {
      const item = await model.findByIdAndDelete(req.params.id).lean();
      if (!item) {
        res.status(404).json({ error: 'Item not found' });
        return;
      }
      res.json({ ok: true });
    }),
  );
}

registerCrud('courses', Course, courseInputSchema, { order: 1, createdAt: 1 });
registerCrud('projects', Project, projectInputSchema, { order: 1, createdAt: 1 });
registerCrud('jobs', Job, jobInputSchema, { createdAt: -1 });
registerCrud('blog', BlogPost, blogInputSchema, { publishedAt: -1 });
registerCrud('landing', LandingPage, landingPageInputSchema, { createdAt: -1 });
