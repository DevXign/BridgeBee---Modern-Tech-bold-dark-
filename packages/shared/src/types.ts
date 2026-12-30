import type { CourseLevel, CourseTrack, LeadStatus, LeadType } from './constants';

export interface UtmPayload {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  landingPage?: string;
  referrer?: string;
}

export interface RoadmapModule {
  phase: 'learn' | 'build' | 'practise' | 'apply';
  title: string;
  topics: string[];
}

export interface CourseDTO {
  _id?: string;
  slug: string;
  title: string;
  shortTitle: string;
  track: CourseTrack;
  code: string;
  tagline: string;
  summary: string;
  level: CourseLevel;
  format: string;
  audience: string[];
  tools: string[];
  outcomes: string[];
  roadmap: RoadmapModule[];
  // Razorpay-ready fields (no live checkout yet)
  feeInr: number | null;
  feeNote: string;
  razorpayEnabled: boolean;
  featured: boolean;
  bentoSpan?: 'wide' | 'tall' | 'default';
  order: number;
  published: boolean;
  seoTitle?: string;
  seoDescription?: string;
}

export interface ProjectDTO {
  _id?: string;
  slug: string;
  title: string;
  track: CourseTrack;
  courseSlug: string;
  type: 'Live Project' | 'Case Study';
  summary: string;
  stack: string[];
  deliverables: string[];
  published: boolean;
  order: number;
}

export interface JobDTO {
  _id?: string;
  slug: string;
  title: string;
  department: 'IT' | 'Finance & Business' | 'Non-IT';
  location: string;
  employmentType: 'FULL_TIME' | 'PART_TIME' | 'INTERN' | 'CONTRACT';
  experienceLevel: 'Fresher' | '1-3 Years' | '3-5 Years' | '5+ Years';
  workMode: 'Onsite' | 'Hybrid' | 'Remote';
  summary: string;
  responsibilities: string[];
  requirements: string[];
  published: boolean;
  closingDate?: string;
  createdAt?: string;
}

export interface BlogPostDTO {
  _id?: string;
  slug: string;
  title: string;
  excerpt: string;
  category: 'IT Careers' | 'Finance Careers' | 'Interview Prep' | 'Hiring Insights';
  tags: string[];
  readingTime: string;
  content: string[];
  published: boolean;
  publishedAt: string;
  seoTitle?: string;
  seoDescription?: string;
}

export interface LandingPageDTO {
  _id?: string;
  slug: string;
  badge: string;
  headline: string;
  subheadline: string;
  track: CourseTrack | 'placement';
  courseSlug?: string;
  highlights: string[];
  ctaLabel: string;
  seoTitle: string;
  seoDescription: string;
  published: boolean;
}

export interface ResumeMeta {
  storedName: string;
  originalName: string;
  mimeType: string;
  sizeBytes: number;
}

export interface LeadDTO {
  _id: string;
  type: LeadType;
  status: LeadStatus;
  name: string;
  email: string;
  phone: string;
  courseInterest?: string;
  profileType?: string;
  companyName?: string;
  roleHiring?: string;
  hiringVolume?: string;
  jobId?: string;
  jobTitle?: string;
  experience?: string;
  portfolioUrl?: string;
  message?: string;
  resume?: ResumeMeta;
  utm?: UtmPayload;
  consentGiven: boolean;
  notes?: string;
  createdAt: string;
}

export interface AdminUserDTO {
  id: string;
  email: string;
  name: string;
  role: 'admin';
}
