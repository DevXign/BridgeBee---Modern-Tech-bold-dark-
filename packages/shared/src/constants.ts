export const BRAND = {
  name: 'BridgeBee',
  tagline: 'Training & Placement Services',
  city: 'Bengaluru',
  region: 'Karnataka',
  country: 'IN',
  phoneDisplay: '+91 63634 19153',
  phoneRaw: '+916363419153',
  whatsappNumber: '916363419153',
  email: 'info@BridgeBee.com',
  audience: ['Freshers', 'Working Professionals', 'Career Switchers'] as const,
  hours: 'Mon – Sat, 9:30 AM – 7:00 PM IST',
  addressShort: 'Bengaluru, Karnataka, India',
  disclaimer:
    'Training, mentorship, and interview preparation are designed to build job readiness. BridgeBee does not guarantee job offers; final hiring decisions rest solely with employers.',
} as const;

export const WHATSAPP_LINK = (text = 'Hi BridgeBee, I would like to enquire about your training and placement services.') =>
  `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(text)}`;

export const COURSE_TRACKS = ['it', 'finance'] as const;
export type CourseTrack = (typeof COURSE_TRACKS)[number];

export const COURSE_LEVELS = ['Beginner', 'Intermediate', 'Job-Ready'] as const;
export type CourseLevel = (typeof COURSE_LEVELS)[number];

export const ROADMAP_STEPS = [
  {
    id: 'learn',
    label: 'Learn',
    code: '01_FOUNDATIONS',
    headline: 'Core concepts, taught hands-on.',
    points: [
      'Structured instructor-led sessions',
      'Clean fundamentals before tools',
      'Doubt clearing & technical mentorship',
    ],
  },
  {
    id: 'build',
    label: 'Build',
    code: '02_LIVE_PROJECTS',
    headline: 'Real workflows, not slides.',
    points: [
      'Guided live projects',
      'Industry-style case studies',
      'Portfolio & GitHub / deck review',
    ],
  },
  {
    id: 'practise',
    label: 'Practise',
    code: '03_INTERVIEW_LAB',
    headline: 'Sharpen your signal.',
    points: [
      'Role-specific resume preparation',
      'Technical & HR mock interviews',
      'Feedback loops on weak areas',
    ],
  },
  {
    id: 'apply',
    label: 'Apply',
    code: '04_OPPORTUNITIES',
    headline: 'Step into real hiring loops.',
    points: [
      'Curated IT & non-IT role alerts',
      'Referral & interview coordination',
      'Support for freshers & experienced',
    ],
  },
] as const;

export const STRENGTHS = [
  {
    title: 'Live Projects',
    code: 'build()',
    summary: 'End-to-end builds modeled on day-to-day team tasks.',
  },
  {
    title: 'Case Studies',
    code: 'analyze()',
    summary: 'Practical business, cloud, and finance problem statements.',
  },
  {
    title: 'Technical Mentorship',
    code: 'mentor()',
    summary: 'Direct code reviews, tool walkthroughs, and career guidance.',
  },
  {
    title: 'Resume Preparation',
    code: 'format()',
    summary: 'ATS-friendly resumes focused on verifiable project work.',
  },
  {
    title: 'Mock Interviews',
    code: 'rehearse()',
    summary: 'Structured technical and behavioral rounds with actionable notes.',
  },
] as const;

export const PLACEMENT_SERVICES = [
  {
    title: 'IT Recruitment',
    code: 'TRACK_IT',
    summary: 'Software, cloud, QA, data, Salesforce, and AI/ML talent pipelines.',
  },
  {
    title: 'Non-IT Recruitment',
    code: 'TRACK_FIN',
    summary: 'Finance, accounting, SAP FICO, banking ops, and analyst roles.',
  },
  {
    title: 'Permanent Staffing',
    code: 'FULL_TIME',
    summary: 'Long-term full-time hiring aligned to role scope and team fit.',
  },
  {
    title: 'Fresher Hiring',
    code: 'ENTRY',
    summary: 'Trained graduates assessed on fundamentals and project readiness.',
  },
  {
    title: 'Experienced Hiring',
    code: 'LATERAL',
    summary: 'Lateral specialists and career switchers screened for practical skills.',
  },
] as const;

export const LEAD_TYPES = ['enquiry', 'hiring', 'application'] as const;
export type LeadType = (typeof LEAD_TYPES)[number];

export const LEAD_STATUSES = ['new', 'contacted', 'qualified', 'closed'] as const;
export type LeadStatus = (typeof LEAD_STATUSES)[number];
