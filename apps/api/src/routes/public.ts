import { Router } from 'express';
import {
  SEED_BLOG_POSTS,
  SEED_COURSES,
  SEED_JOBS,
  SEED_LANDING_PAGES,
  SEED_PROJECTS,
  applicationSchema,
  enquirySchema,
  hiringSchema,
} from '@bridgebee/shared';
import { isDbConnected } from '../config/db';
import { BlogPost, Course, Job, LandingPage, Lead, Project } from '../models';
import { asyncHandler, hashIp, publicFormLimiter, verifySpamGuard } from '../middleware/security';
import { sendLeadAlert } from '../services/mailer';
import { resumeUpload, saveValidatedResume } from '../services/upload';

export const publicRouter = Router();

publicRouter.get('/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'bridgebee-api',
    dbConnected: isDbConnected(),
    timestamp: new Date().toISOString(),
  });
});

publicRouter.get(
  '/courses',
  asyncHandler(async (req, res) => {
    const track = req.query.track as string | undefined;
    if (!isDbConnected()) {
      const items = SEED_COURSES.filter((c) => c.published && (!track || c.track === track));
      res.json({ items, source: 'fallback' });
      return;
    }
    const filter: Record<string, unknown> = { published: true };
    if (track === 'it' || track === 'finance') filter.track = track;
    const items = await Course.find(filter).sort({ order: 1, createdAt: 1 }).lean();
    res.json({ items, source: 'db' });
  }),
);

publicRouter.get(
  '/courses/:slug',
  asyncHandler(async (req, res) => {
    const slug = String(req.params.slug).toLowerCase();
    if (!isDbConnected()) {
      const item = SEED_COURSES.find((c) => c.slug === slug && c.published);
      if (!item) {
        res.status(404).json({ error: 'Course not found' });
        return;
      }
      res.json({ item, source: 'fallback' });
      return;
    }
    const item = await Course.findOne({ slug, published: true }).lean();
    if (!item) {
      res.status(404).json({ error: 'Course not found' });
      return;
    }
    res.json({ item, source: 'db' });
  }),
);

publicRouter.get(
  '/projects',
  asyncHandler(async (req, res) => {
    const track = req.query.track as string | undefined;
    const courseSlug = req.query.courseSlug as string | undefined;
    if (!isDbConnected()) {
      const items = SEED_PROJECTS.filter(
        (p) => p.published && (!track || p.track === track) && (!courseSlug || p.courseSlug === courseSlug),
      );
      res.json({ items, source: 'fallback' });
      return;
    }
    const filter: Record<string, unknown> = { published: true };
    if (track === 'it' || track === 'finance') filter.track = track;
    if (courseSlug) filter.courseSlug = courseSlug;
    const items = await Project.find(filter).sort({ order: 1 }).lean();
    res.json({ items, source: 'db' });
  }),
);

publicRouter.get(
  '/jobs',
  asyncHandler(async (req, res) => {
    const department = req.query.department as string | undefined;
    if (!isDbConnected()) {
      const items = SEED_JOBS.filter(
        (j) => j.published && (!department || j.department === department),
      );
      res.json({ items, source: 'fallback' });
      return;
    }
    const filter: Record<string, unknown> = { published: true };
    if (department) filter.department = department;
    const items = await Job.find(filter).sort({ createdAt: -1 }).lean();
    res.json({ items, source: 'db' });
  }),
);

publicRouter.get(
  '/jobs/:slug',
  asyncHandler(async (req, res) => {
    const slug = String(req.params.slug).toLowerCase();
    if (!isDbConnected()) {
      const item = SEED_JOBS.find((j) => j.slug === slug && j.published);
      if (!item) {
        res.status(404).json({ error: 'Role not found' });
        return;
      }
      res.json({ item, source: 'fallback' });
      return;
    }
    const item = await Job.findOne({ slug, published: true }).lean();
    if (!item) {
      res.status(404).json({ error: 'Role not found' });
      return;
    }
    res.json({ item, source: 'db' });
  }),
);

publicRouter.get(
  '/blog',
  asyncHandler(async (_req, res) => {
    if (!isDbConnected()) {
      res.json({ items: SEED_BLOG_POSTS.filter((b) => b.published), source: 'fallback' });
      return;
    }
    const items = await BlogPost.find({ published: true }).sort({ publishedAt: -1 }).lean();
    res.json({ items, source: 'db' });
  }),
);

publicRouter.get(
  '/blog/:slug',
  asyncHandler(async (req, res) => {
    const slug = String(req.params.slug).toLowerCase();
    if (!isDbConnected()) {
      const item = SEED_BLOG_POSTS.find((b) => b.slug === slug && b.published);
      if (!item) {
        res.status(404).json({ error: 'Article not found' });
        return;
      }
      res.json({ item, source: 'fallback' });
      return;
    }
    const item = await BlogPost.findOne({ slug, published: true }).lean();
    if (!item) {
      res.status(404).json({ error: 'Article not found' });
      return;
    }
    res.json({ item, source: 'db' });
  }),
);

publicRouter.get(
  '/landing/:slug',
  asyncHandler(async (req, res) => {
    const slug = String(req.params.slug).toLowerCase();
    if (!isDbConnected()) {
      const item = SEED_LANDING_PAGES.find((l) => l.slug === slug && l.published);
      if (!item) {
        res.status(404).json({ error: 'Landing page not found' });
        return;
      }
      res.json({ item, source: 'fallback' });
      return;
    }
    const item = await LandingPage.findOne({ slug, published: true }).lean();
    if (!item) {
      res.status(404).json({ error: 'Landing page not found' });
      return;
    }
    res.json({ item, source: 'db' });
  }),
);

publicRouter.get(
  '/landing',
  asyncHandler(async (_req, res) => {
    if (!isDbConnected()) {
      res.json({ items: SEED_LANDING_PAGES.filter((l) => l.published), source: 'fallback' });
      return;
    }
    const items = await LandingPage.find({ published: true }).lean();
    res.json({ items, source: 'db' });
  }),
);

publicRouter.post(
  '/leads/enquiry',
  publicFormLimiter,
  asyncHandler(async (req, res) => {
    const parsed = enquirySchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Please check your details.', issues: parsed.error.flatten().fieldErrors });
      return;
    }

    const guard = await verifySpamGuard(parsed.data);
    if (!guard.ok) {
      if (guard.silent) {
        res.status(201).json({ ok: true, message: 'Thank you. Our team will reach out shortly.' });
        return;
      }
      res.status(400).json({ error: guard.reason });
      return;
    }

    if (!isDbConnected()) {
      res.status(503).json({ error: 'Database is currently unavailable. Please call or WhatsApp +91 6363419153.' });
      return;
    }

    const lead = await Lead.create({
      type: 'enquiry',
      status: 'new',
      name: parsed.data.name,
      email: parsed.data.email,
      phone: parsed.data.phone,
      courseInterest: parsed.data.courseInterest,
      profileType: parsed.data.profileType,
      message: parsed.data.message,
      utm: parsed.data.utm,
      consentGiven: parsed.data.consentGiven,
      ipHash: hashIp(req.ip),
    });

    void sendLeadAlert(`New Enquiry: ${parsed.data.courseInterest}`, {
      Name: parsed.data.name,
      Phone: parsed.data.phone,
      Email: parsed.data.email,
      Interest: parsed.data.courseInterest,
      Profile: parsed.data.profileType,
      Campaign: parsed.data.utm?.utm_campaign,
      Source: parsed.data.utm?.utm_source,
      Message: parsed.data.message,
    });

    res.status(201).json({
      ok: true,
      id: lead._id,
      message: 'Enquiry received. We will contact you shortly.',
    });
  }),
);

publicRouter.post(
  '/leads/hiring',
  publicFormLimiter,
  asyncHandler(async (req, res) => {
    const parsed = hiringSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Please check your details.', issues: parsed.error.flatten().fieldErrors });
      return;
    }

    const guard = await verifySpamGuard(parsed.data);
    if (!guard.ok) {
      if (guard.silent) {
        res.status(201).json({ ok: true, message: 'Hiring request submitted.' });
        return;
      }
      res.status(400).json({ error: guard.reason });
      return;
    }

    if (!isDbConnected()) {
      res.status(503).json({ error: 'Database is currently unavailable. Please email info@BridgeBee.com.' });
      return;
    }

    const lead = await Lead.create({
      type: 'hiring',
      status: 'new',
      name: parsed.data.name,
      email: parsed.data.email,
      phone: parsed.data.phone,
      companyName: parsed.data.companyName,
      roleHiring: parsed.data.roleHiring,
      hiringVolume: parsed.data.hiringVolume,
      message: parsed.data.message,
      utm: parsed.data.utm,
      consentGiven: parsed.data.consentGiven,
      ipHash: hashIp(req.ip),
    });

    void sendLeadAlert(`New Hiring Request: ${parsed.data.companyName}`, {
      Contact: parsed.data.name,
      Company: parsed.data.companyName,
      Roles: parsed.data.roleHiring,
      Volume: parsed.data.hiringVolume,
      Email: parsed.data.email,
      Phone: parsed.data.phone,
      Message: parsed.data.message,
    });

    res.status(201).json({
      ok: true,
      id: lead._id,
      message: 'Hiring request received. Our placement team will respond soon.',
    });
  }),
);

publicRouter.post(
  '/leads/apply',
  publicFormLimiter,
  resumeUpload.single('resume'),
  asyncHandler(async (req, res) => {
    let utmParsed: unknown = undefined;
    if (typeof req.body.utm === 'string' && req.body.utm.trim()) {
      try {
        utmParsed = JSON.parse(req.body.utm);
      } catch {
        utmParsed = undefined;
      }
    }

    const parsed = applicationSchema.safeParse({
      ...req.body,
      utm: utmParsed,
    });
    if (!parsed.success) {
      res.status(400).json({ error: 'Please check your application details.', issues: parsed.error.flatten().fieldErrors });
      return;
    }

    const guard = await verifySpamGuard(parsed.data);
    if (!guard.ok) {
      if (guard.silent) {
        res.status(201).json({ ok: true, message: 'Application received.' });
        return;
      }
      res.status(400).json({ error: guard.reason });
      return;
    }

    if (!req.file) {
      res.status(400).json({ error: 'Please attach your resume (PDF or DOCX, max 5 MB).' });
      return;
    }

    if (!isDbConnected()) {
      res.status(503).json({ error: 'Database is currently unavailable. Please email info@BridgeBee.com.' });
      return;
    }

    let resumeMeta;
    try {
      resumeMeta = await saveValidatedResume(req.file);
    } catch (err) {
      res.status(400).json({ error: (err as Error).message });
      return;
    }

    const lead = await Lead.create({
      type: 'application',
      status: 'new',
      name: parsed.data.name,
      email: parsed.data.email,
      phone: parsed.data.phone,
      jobId: parsed.data.jobId,
      jobTitle: parsed.data.jobTitle,
      experience: parsed.data.experience,
      portfolioUrl: parsed.data.portfolioUrl,
      message: parsed.data.message,
      resume: resumeMeta,
      utm: parsed.data.utm,
      consentGiven: parsed.data.consentGiven,
      ipHash: hashIp(req.ip),
    });

    void sendLeadAlert(`New Job Application: ${parsed.data.jobTitle}`, {
      Candidate: parsed.data.name,
      Role: parsed.data.jobTitle,
      Experience: parsed.data.experience,
      Email: parsed.data.email,
      Phone: parsed.data.phone,
      Resume: `${resumeMeta.originalName} (${Math.round(resumeMeta.sizeBytes / 1024)} KB, stored privately)`,
      Portfolio: parsed.data.portfolioUrl,
    });

    res.status(201).json({
      ok: true,
      id: lead._id,
      message: 'Application submitted. Our recruitment team will review your profile.',
    });
  }),
);
