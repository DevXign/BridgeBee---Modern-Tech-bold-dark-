import {
  SEED_BLOG_POSTS,
  SEED_COURSES,
  SEED_JOBS,
  SEED_LANDING_PAGES,
  SEED_PROJECTS,
  type BlogPostDTO,
  type CourseDTO,
  type JobDTO,
  type LandingPageDTO,
  type ProjectDTO,
} from '@bridgebee/shared';

export const PUBLIC_API_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, '') || 'http://localhost:4000';

const INTERNAL_API_URL =
  process.env.API_INTERNAL_URL?.replace(/\/$/, '') || PUBLIC_API_URL;

async function fetchJson<T>(path: string, fallback: T): Promise<T> {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3000);
    const res = await fetch(`${INTERNAL_API_URL}${path}`, {
      next: { revalidate: 60 },
      signal: controller.signal,
    });
    clearTimeout(timer);
    if (!res.ok) return fallback;
    return (await res.json()) as T;
  } catch {
    return fallback;
  }
}

export async function getCourses(track?: 'it' | 'finance'): Promise<CourseDTO[]> {
  const qs = track ? `?track=${track}` : '';
  const fallbackItems = SEED_COURSES.filter((c) => c.published && (!track || c.track === track));
  const data = await fetchJson<{ items: CourseDTO[] }>(`/api/courses${qs}`, {
    items: fallbackItems,
  });
  return data.items;
}

export async function getCourseBySlug(slug: string): Promise<CourseDTO | null> {
  const fallbackItem = SEED_COURSES.find((c) => c.slug === slug && c.published) ?? null;
  const data = await fetchJson<{ item: CourseDTO | null }>(`/api/courses/${slug}`, {
    item: fallbackItem,
  });
  return data.item;
}

export async function getProjects(params?: {
  track?: 'it' | 'finance';
  courseSlug?: string;
}): Promise<ProjectDTO[]> {
  const search = new URLSearchParams();
  if (params?.track) search.set('track', params.track);
  if (params?.courseSlug) search.set('courseSlug', params.courseSlug);
  const qs = search.toString() ? `?${search.toString()}` : '';
  const fallbackItems = SEED_PROJECTS.filter(
    (p) =>
      p.published &&
      (!params?.track || p.track === params.track) &&
      (!params?.courseSlug || p.courseSlug === params.courseSlug),
  );
  const data = await fetchJson<{ items: ProjectDTO[] }>(`/api/projects${qs}`, {
    items: fallbackItems,
  });
  return data.items;
}

export async function getJobs(department?: string): Promise<JobDTO[]> {
  const qs = department ? `?department=${encodeURIComponent(department)}` : '';
  const fallbackItems = SEED_JOBS.filter(
    (j) => j.published && (!department || j.department === department),
  );
  const data = await fetchJson<{ items: JobDTO[] }>(`/api/jobs${qs}`, {
    items: fallbackItems,
  });
  return data.items;
}

export async function getJobBySlug(slug: string): Promise<JobDTO | null> {
  const fallbackItem = SEED_JOBS.find((j) => j.slug === slug && j.published) ?? null;
  const data = await fetchJson<{ item: JobDTO | null }>(`/api/jobs/${slug}`, {
    item: fallbackItem,
  });
  return data.item;
}

export async function getBlogPosts(): Promise<BlogPostDTO[]> {
  const data = await fetchJson<{ items: BlogPostDTO[] }>('/api/blog', {
    items: SEED_BLOG_POSTS.filter((b) => b.published),
  });
  return data.items;
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPostDTO | null> {
  const fallbackItem = SEED_BLOG_POSTS.find((b) => b.slug === slug && b.published) ?? null;
  const data = await fetchJson<{ item: BlogPostDTO | null }>(`/api/blog/${slug}`, {
    item: fallbackItem,
  });
  return data.item;
}

export async function getLandingPages(): Promise<LandingPageDTO[]> {
  const data = await fetchJson<{ items: LandingPageDTO[] }>('/api/landing', {
    items: SEED_LANDING_PAGES.filter((l) => l.published),
  });
  return data.items;
}

export async function getLandingPageBySlug(slug: string): Promise<LandingPageDTO | null> {
  const fallbackItem = SEED_LANDING_PAGES.find((l) => l.slug === slug && l.published) ?? null;
  const data = await fetchJson<{ item: LandingPageDTO | null }>(`/api/landing/${slug}`, {
    item: fallbackItem,
  });
  return data.item;
}
