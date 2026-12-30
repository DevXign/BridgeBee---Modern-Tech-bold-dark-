import { z } from 'zod';
import { COURSE_LEVELS, COURSE_TRACKS, LEAD_STATUSES } from './constants';

const phoneRegex = /^[+\d][\d\s-]{8,16}$/;

export const utmSchema = z
  .object({
    utm_source: z.string().max(120).optional(),
    utm_medium: z.string().max(120).optional(),
    utm_campaign: z.string().max(150).optional(),
    utm_term: z.string().max(120).optional(),
    utm_content: z.string().max(120).optional(),
    landingPage: z.string().max(300).optional(),
    referrer: z.string().max(300).optional(),
  })
  .optional();

export const spamGuardFields = {
  website: z.string().max(200).optional(), // honeypot — must be empty
  startedAt: z.coerce.number().optional(), // client form mount timestamp
  captchaToken: z.string().max(2000).optional(),
};

export const enquirySchema = z.object({
  name: z.string().trim().min(2, 'Enter your full name').max(100),
  email: z.string().trim().email('Enter a valid email').max(150),
  phone: z.string().trim().regex(phoneRegex, 'Enter a valid phone number'),
  courseInterest: z.string().trim().min(1, 'Select a course or track').max(120),
  profileType: z
    .enum(['Fresher', 'Working Professional', 'Career Switcher'])
    .default('Fresher'),
  message: z.string().trim().max(1500).optional().default(''),
  consentGiven: z.literal(true, {
    errorMap: () => ({ message: 'Please accept the privacy policy to continue.' }),
  }),
  utm: utmSchema,
  ...spamGuardFields,
});

export const hiringSchema = z.object({
  name: z.string().trim().min(2, 'Enter your name').max(100),
  email: z.string().trim().email('Enter a valid work email').max(150),
  phone: z.string().trim().regex(phoneRegex, 'Enter a valid phone number'),
  companyName: z.string().trim().min(2, 'Enter company name').max(150),
  roleHiring: z.string().trim().min(2, 'Specify roles to hire').max(200),
  hiringVolume: z.string().trim().max(60).optional().default(''),
  message: z.string().trim().max(1500).optional().default(''),
  consentGiven: z.literal(true, {
    errorMap: () => ({ message: 'Please accept the privacy policy to continue.' }),
  }),
  utm: utmSchema,
  ...spamGuardFields,
});

export const applicationSchema = z.object({
  name: z.string().trim().min(2, 'Enter your full name').max(100),
  email: z.string().trim().email('Enter a valid email').max(150),
  phone: z.string().trim().regex(phoneRegex, 'Enter a valid phone number'),
  jobId: z.string().trim().max(80).optional().default(''),
  jobTitle: z.string().trim().min(2, 'Role title is required').max(150),
  experience: z.string().trim().min(1, 'Select experience').max(60),
  portfolioUrl: z
    .string()
    .trim()
    .max(300)
    .optional()
    .default('')
    .refine(
      (val) => val === '' || /^https?:\/\//i.test(val),
      'Include https:// in your link',
    ),
  message: z.string().trim().max(1500).optional().default(''),
  consentGiven: z
    .union([z.literal(true), z.literal('true')])
    .transform(() => true as const),
  utm: utmSchema,
  ...spamGuardFields,
});

export const loginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(6).max(128),
});

export const leadUpdateSchema = z.object({
  status: z.enum(LEAD_STATUSES).optional(),
  notes: z.string().max(2000).optional(),
});

export const courseInputSchema = z.object({
  slug: z.string().trim().min(2).max(100).regex(/^[a-z0-9-]+$/),
  title: z.string().trim().min(2).max(120),
  shortTitle: z.string().trim().min(2).max(60),
  track: z.enum(COURSE_TRACKS),
  code: z.string().trim().min(2).max(20),
  tagline: z.string().trim().min(2).max(140),
  summary: z.string().trim().min(10).max(600),
  level: z.enum(COURSE_LEVELS),
  format: z.string().trim().min(2).max(80),
  audience: z.array(z.string().trim().min(1)).default([]),
  tools: z.array(z.string().trim().min(1)).default([]),
  outcomes: z.array(z.string().trim().min(1)).default([]),
  roadmap: z
    .array(
      z.object({
        phase: z.enum(['learn', 'build', 'practise', 'apply']),
        title: z.string().trim().min(2),
        topics: z.array(z.string().trim().min(1)),
      }),
    )
    .default([]),
  feeInr: z.number().nonnegative().nullable().default(null),
  feeNote: z.string().trim().max(200).default('Contact for current batch fee & schedule.'),
  razorpayEnabled: z.boolean().default(false),
  featured: z.boolean().default(false),
  bentoSpan: z.enum(['wide', 'tall', 'default']).default('default'),
  order: z.number().int().default(0),
  published: z.boolean().default(true),
  seoTitle: z.string().trim().max(120).optional(),
  seoDescription: z.string().trim().max(220).optional(),
});

export const projectInputSchema = z.object({
  slug: z.string().trim().min(2).max(100).regex(/^[a-z0-9-]+$/),
  title: z.string().trim().min(2).max(140),
  track: z.enum(COURSE_TRACKS),
  courseSlug: z.string().trim().min(2).max(100),
  type: z.enum(['Live Project', 'Case Study']),
  summary: z.string().trim().min(10).max(500),
  stack: z.array(z.string().trim().min(1)).default([]),
  deliverables: z.array(z.string().trim().min(1)).default([]),
  published: z.boolean().default(true),
  order: z.number().int().default(0),
});

export const jobInputSchema = z.object({
  slug: z.string().trim().min(2).max(100).regex(/^[a-z0-9-]+$/),
  title: z.string().trim().min(2).max(140),
  department: z.enum(['IT', 'Finance & Business', 'Non-IT']),
  location: z.string().trim().min(2).max(120),
  employmentType: z.enum(['FULL_TIME', 'PART_TIME', 'INTERN', 'CONTRACT']),
  experienceLevel: z.enum(['Fresher', '1-3 Years', '3-5 Years', '5+ Years']),
  workMode: z.enum(['Onsite', 'Hybrid', 'Remote']),
  summary: z.string().trim().min(10).max(600),
  responsibilities: z.array(z.string().trim().min(1)).default([]),
  requirements: z.array(z.string().trim().min(1)).default([]),
  published: z.boolean().default(true),
  closingDate: z.string().trim().optional(),
});

export const blogInputSchema = z.object({
  slug: z.string().trim().min(2).max(120).regex(/^[a-z0-9-]+$/),
  title: z.string().trim().min(4).max(160),
  excerpt: z.string().trim().min(10).max(260),
  category: z.enum([
    'IT Careers',
    'Finance Careers',
    'Interview Prep',
    'Hiring Insights',
  ]),
  tags: z.array(z.string().trim().min(1)).default([]),
  readingTime: z.string().trim().max(30).default('4 min read'),
  content: z.array(z.string().trim().min(1)).min(1),
  published: z.boolean().default(true),
  publishedAt: z.string().trim().optional(),
  seoTitle: z.string().trim().max(120).optional(),
  seoDescription: z.string().trim().max(220).optional(),
});

export const landingPageInputSchema = z.object({
  slug: z.string().trim().min(2).max(120).regex(/^[a-z0-9-]+$/),
  badge: z.string().trim().min(2).max(60),
  headline: z.string().trim().min(4).max(140),
  subheadline: z.string().trim().min(6).max(260),
  track: z.enum(['it', 'finance', 'placement']),
  courseSlug: z.string().trim().max(100).optional(),
  highlights: z.array(z.string().trim().min(1)).default([]),
  ctaLabel: z.string().trim().min(2).max(50).default('Enquire Now'),
  seoTitle: z.string().trim().min(4).max(120),
  seoDescription: z.string().trim().min(10).max(220),
  published: z.boolean().default(true),
});
