'use client';

import {
  Download,
  FileDown,
  Loader2,
  LogOut,
  Plus,
  RefreshCw,
  Trash2,
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';
import type { AdminUserDTO, LeadDTO, LeadStatus } from '@bridgebee/shared';
import { PUBLIC_API_URL } from '@/lib/api';

type Tab = 'overview' | 'leads' | 'courses' | 'projects' | 'jobs' | 'blog' | 'landing';

type OverviewCounts = {
  courses: number;
  projects: number;
  jobs: number;
  blog: number;
  landing: number;
  leads: { total: number; new: number; enquiries: number; hiring: number; applications: number };
};

const RESOURCE_TEMPLATES: Record<Exclude<Tab, 'overview' | 'leads'>, Record<string, unknown>> = {
  courses: {
    slug: 'new-course-slug',
    title: 'New Course Title',
    shortTitle: 'New Course',
    track: 'it',
    code: 'IT-09',
    tagline: 'Short punchy tagline.',
    summary: 'Concise description of the training scope and live projects.',
    level: 'Job-Ready',
    format: 'Mentor-Led • Live Projects',
    audience: ['Freshers', 'Career Switchers'],
    tools: ['Tool 1', 'Tool 2'],
    outcomes: ['Build a practical deliverable'],
    roadmap: [
      { phase: 'learn', title: 'Foundations', topics: ['Core concepts'] },
      { phase: 'build', title: 'Live Project', topics: ['Hands-on build'] },
      { phase: 'practise', title: 'Interview Prep', topics: ['Mock interviews'] },
      { phase: 'apply', title: 'Hiring Support', topics: ['Role alerts'] },
    ],
    feeInr: null,
    feeNote: 'Fee shared during counselling. Online checkout coming soon.',
    razorpayEnabled: false,
    featured: false,
    bentoSpan: 'default',
    order: 20,
    published: true,
  },
  projects: {
    slug: 'new-project-slug',
    title: 'New Live Project',
    track: 'it',
    courseSlug: 'java-full-stack',
    type: 'Live Project',
    summary: 'Concise project objective and scope.',
    stack: ['Java', 'Spring Boot'],
    deliverables: ['Working repo', 'Documentation'],
    published: true,
    order: 10,
  },
  jobs: {
    slug: 'new-job-slug',
    title: 'Role Title',
    department: 'IT',
    location: 'Bengaluru',
    employmentType: 'FULL_TIME',
    experienceLevel: 'Fresher',
    workMode: 'Hybrid',
    summary: 'Short role summary for applicants.',
    responsibilities: ['Key responsibility'],
    requirements: ['Core requirement'],
    published: true,
  },
  blog: {
    slug: 'new-blog-slug',
    title: 'New Article Title',
    excerpt: 'Short summary displayed in cards and meta description.',
    category: 'Interview Prep',
    tags: ['Bengaluru'],
    readingTime: '3 min read',
    content: ['First paragraph.', 'Second paragraph.'],
    published: true,
    publishedAt: new Date().toISOString().split('T')[0],
  },
  landing: {
    slug: 'new-campaign-slug',
    badge: 'CAMPAIGN • BENGALURU',
    headline: 'Clear campaign headline.',
    subheadline: 'Focused single-sentence value proposition.',
    track: 'it',
    highlights: ['Highlight one', 'Highlight two'],
    ctaLabel: 'Enquire Now',
    seoTitle: 'Campaign Title | BridgeBee',
    seoDescription: 'Short SEO description for this campaign landing page.',
    published: true,
  },
};

export default function AdminDashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<AdminUserDTO | null>(null);
  const [authChecking, setAuthChecking] = useState(true);
  const [tab, setTab] = useState<Tab>('overview');
  const [counts, setCounts] = useState<OverviewCounts | null>(null);
  const [leads, setLeads] = useState<LeadDTO[]>([]);
  const [leadFilter, setLeadFilter] = useState<'all' | 'enquiry' | 'hiring' | 'application'>('all');
  const [items, setItems] = useState<Record<string, any>[]>([]);
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [jsonDraft, setJsonDraft] = useState('');

  const apiFetch = useCallback(
    async (path: string, init?: RequestInit) => {
      const res = await fetch(`${PUBLIC_API_URL}${path}`, {
        credentials: 'include',
        headers: {
          ...(init?.body ? { 'Content-Type': 'application/json' } : {}),
          ...init?.headers,
        },
        ...init,
      });
      if (res.status === 401) {
        router.replace('/admin/login');
        throw new Error('Unauthorized');
      }
      return res;
    },
    [router],
  );

  useEffect(() => {
    (async () => {
      try {
        const res = await apiFetch('/api/auth/me');
        const data = (await res.json()) as { user: AdminUserDTO };
        setUser(data.user);
      } catch {
        // redirected to login
      } finally {
        setAuthChecking(false);
      }
    })();
  }, [apiFetch]);

  const loadTab = useCallback(
    async (target: Tab) => {
      setBusy(true);
      setFeedback('');
      try {
        if (target === 'overview') {
          const res = await apiFetch('/api/admin/overview');
          const data = (await res.json()) as { counts: OverviewCounts };
          setCounts(data.counts);
        } else if (target === 'leads') {
          const qs = leadFilter === 'all' ? '' : `?type=${leadFilter}`;
          const res = await apiFetch(`/api/admin/leads${qs}`);
          const data = (await res.json()) as { items: LeadDTO[] };
          setLeads(data.items);
        } else {
          const res = await apiFetch(`/api/admin/${target}`);
          const data = (await res.json()) as { items: Record<string, any>[] };
          setItems(data.items);
        }
      } catch (err) {
        if ((err as Error).message !== 'Unauthorized') {
          setFeedback('Failed to load data. Check API connection.');
        }
      } finally {
        setBusy(false);
      }
    },
    [apiFetch, leadFilter],
  );

  useEffect(() => {
    if (!authChecking && user) {
      void loadTab(tab);
    }
  }, [authChecking, user, tab, leadFilter, loadTab]);

  async function logout() {
    await fetch(`${PUBLIC_API_URL}/api/auth/logout`, {
      method: 'POST',
      credentials: 'include',
    });
    router.replace('/admin/login');
  }

  async function updateLeadStatus(id: string, status: LeadStatus) {
    const res = await apiFetch(`/api/admin/leads/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      setLeads((prev) => prev.map((l) => (l._id === id ? { ...l, status } : l)));
      setFeedback('Lead status updated.');
    }
  }

  async function deleteLead(id: string) {
    if (!window.confirm('Delete this lead and any attached resume permanently?')) return;
    const res = await apiFetch(`/api/admin/leads/${id}`, { method: 'DELETE' });
    if (res.ok) {
      setLeads((prev) => prev.filter((l) => l._id !== id));
      setFeedback('Lead deleted.');
    }
  }

  function startCreate(resource: Exclude<Tab, 'overview' | 'leads'>) {
    setEditingId('new');
    setJsonDraft(JSON.stringify(RESOURCE_TEMPLATES[resource], null, 2));
    setFeedback('');
  }

  function startEdit(item: Record<string, any>) {
    const copy = { ...item };
    delete copy._id;
    delete copy.__v;
    delete copy.createdAt;
    delete copy.updatedAt;
    setEditingId(String(item._id));
    setJsonDraft(JSON.stringify(copy, null, 2));
    setFeedback('');
  }

  async function saveResource() {
    if (tab === 'overview' || tab === 'leads') return;
    let payload: unknown;
    try {
      payload = JSON.parse(jsonDraft);
    } catch {
      setFeedback('Invalid JSON syntax.');
      return;
    }

    setBusy(true);
    setFeedback('');
    try {
      const isNew = editingId === 'new';
      const res = await apiFetch(
        isNew ? `/api/admin/${tab}` : `/api/admin/${tab}/${editingId}`,
        {
          method: isNew ? 'POST' : 'PUT',
          body: JSON.stringify(payload),
        },
      );
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setFeedback(data.error || 'Save failed. Check field schema.');
        return;
      }
      setEditingId(null);
      setJsonDraft('');
      setFeedback(isNew ? 'Created successfully.' : 'Updated successfully.');
      await loadTab(tab);
    } finally {
      setBusy(false);
    }
  }

  async function deleteResource(id: string) {
    if (tab === 'overview' || tab === 'leads') return;
    if (!window.confirm('Delete this record?')) return;
    const res = await apiFetch(`/api/admin/${tab}/${id}`, { method: 'DELETE' });
    if (res.ok) {
      setFeedback('Deleted.');
      await loadTab(tab);
    }
  }

  if (authChecking) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-violet-500" />
      </div>
    );
  }

  if (!user) return null;

  const tabs: { id: Tab; label: string }[] = [
    { id: 'overview', label: 'Overview' },
    { id: 'leads', label: 'Leads & Resumes' },
    { id: 'courses', label: 'Courses' },
    { id: 'projects', label: 'Projects' },
    { id: 'jobs', label: 'Jobs' },
    { id: 'blog', label: 'Blog' },
    { id: 'landing', label: 'Campaigns' },
  ];

  return (
    <section className="container-page py-10">
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 dark:border-white/10 sm:flex-row sm:items-center">
        <div>
          <p className="font-mono text-xs text-violet-600 dark:text-cyan-400">
            admin_console • {user.email}
          </p>
          <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white">
            BridgeBee Admin
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => void loadTab(tab)} className="btn-secondary px-3 py-2 text-xs">
            <RefreshCw className={`h-3.5 w-3.5 ${busy ? 'animate-spin' : ''}`} /> Refresh
          </button>
          <button type="button" onClick={logout} className="btn-secondary px-3 py-2 text-xs">
            <LogOut className="h-3.5 w-3.5" /> Logout
          </button>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => {
              setEditingId(null);
              setTab(t.id);
            }}
            className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
              tab === t.id
                ? 'bg-gradient-to-r from-violet-600 to-cyan-500 text-white'
                : 'border border-slate-300 text-slate-700 hover:border-violet-400 dark:border-white/15 dark:text-slate-300'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {feedback && (
        <p className="mt-4 rounded-xl border border-cyan-500/40 bg-cyan-500/10 px-3 py-2 text-xs text-cyan-800 dark:text-cyan-200">
          {feedback}
        </p>
      )}

      {tab === 'overview' && counts && (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: 'New Leads', value: counts.leads.new },
            { label: 'Total Leads', value: counts.leads.total },
            { label: 'Enquiries', value: counts.leads.enquiries },
            { label: 'Applications', value: counts.leads.applications },
            { label: 'Hiring Requests', value: counts.leads.hiring },
            { label: 'Courses', value: counts.courses },
            { label: 'Open Jobs', value: counts.jobs },
            { label: 'Projects / Blog / LP', value: `${counts.projects} / ${counts.blog} / ${counts.landing}` },
          ].map((stat) => (
            <div key={stat.label} className="card-tech p-5">
              <p className="font-mono text-[11px] uppercase text-slate-500">{stat.label}</p>
              <p className="mt-2 font-display text-3xl font-bold text-slate-900 dark:text-white">
                {stat.value}
              </p>
            </div>
          ))}
        </div>
      )}

      {tab === 'leads' && (
        <div className="mt-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {(['all', 'enquiry', 'hiring', 'application'] as const).map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setLeadFilter(f)}
                  className={`rounded-full border px-3 py-1 font-mono text-xs ${
                    leadFilter === f
                      ? 'border-cyan-400 bg-cyan-400/15 text-cyan-700 dark:text-cyan-200'
                      : 'border-slate-300 text-slate-600 dark:border-white/15 dark:text-slate-400'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
            <a
              href={`${PUBLIC_API_URL}/api/admin/leads/export/csv`}
              className="btn-secondary px-3 py-2 text-xs"
            >
              <Download className="h-3.5 w-3.5" /> Export CSV
            </a>
          </div>

          <div className="card-tech overflow-x-auto">
            <table className="w-full min-w-[780px] text-left text-xs">
              <thead className="border-b border-slate-200 font-mono uppercase text-slate-500 dark:border-white/10">
                <tr>
                  <th className="p-3">Type</th>
                  <th className="p-3">Contact</th>
                  <th className="p-3">Interest / Role / Co</th>
                  <th className="p-3">UTM</th>
                  <th className="p-3">Resume</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/70 dark:divide-white/10">
                {leads.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="p-6 text-center text-slate-500">
                      No leads found.
                    </td>
                  </tr>
                ) : (
                  leads.map((lead) => (
                    <tr key={lead._id} className="align-top">
                      <td className="p-3 font-mono uppercase text-violet-600 dark:text-cyan-300">
                        {lead.type}
                      </td>
                      <td className="p-3">
                        <p className="font-semibold text-slate-900 dark:text-white">{lead.name}</p>
                        <p className="text-slate-500">{lead.email}</p>
                        <p className="text-slate-500">{lead.phone}</p>
                      </td>
                      <td className="p-3 text-slate-700 dark:text-slate-300">
                        {lead.courseInterest || lead.jobTitle || lead.companyName}
                        {lead.roleHiring && <p className="text-slate-500">{lead.roleHiring}</p>}
                        {lead.profileType && <p className="text-slate-500">{lead.profileType}</p>}
                        {lead.experience && <p className="text-slate-500">{lead.experience}</p>}
                      </td>
                      <td className="p-3 font-mono text-[11px] text-slate-500">
                        {lead.utm?.utm_source || '-'}
                        {lead.utm?.utm_campaign ? ` / ${lead.utm.utm_campaign}` : ''}
                      </td>
                      <td className="p-3">
                        {lead.resume ? (
                          <a
                            href={`${PUBLIC_API_URL}/api/admin/leads/${lead._id}/resume`}
                            className="inline-flex items-center gap-1 rounded-lg border border-cyan-500/40 px-2.5 py-1 font-mono text-[11px] text-cyan-700 hover:bg-cyan-500/10 dark:text-cyan-300"
                          >
                            <FileDown className="h-3.5 w-3.5" /> PDF/DOCX
                          </a>
                        ) : (
                          <span className="text-slate-400">—</span>
                        )}
                      </td>
                      <td className="p-3">
                        <select
                          aria-label={`Status for ${lead.name}`}
                          className="input-field py-1 text-xs"
                          value={lead.status}
                          onChange={(e) => void updateLeadStatus(lead._id, e.target.value as LeadStatus)}
                        >
                          <option value="new">new</option>
                          <option value="contacted">contacted</option>
                          <option value="qualified">qualified</option>
                          <option value="closed">closed</option>
                        </select>
                      </td>
                      <td className="p-3 text-right">
                        <button
                          type="button"
                          onClick={() => void deleteLead(lead._id)}
                          aria-label={`Delete ${lead.name}`}
                          className="rounded-lg p-1.5 text-rose-500 hover:bg-rose-500/10"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab !== 'overview' && tab !== 'leads' && (
        <div className="mt-6 space-y-4">
          <div className="flex items-center justify-between">
            <p className="font-mono text-xs text-slate-500">{items.length} records</p>
            <button type="button" onClick={() => startCreate(tab)} className="btn-primary px-4 py-2 text-xs">
              <Plus className="h-4 w-4" /> Add {tab.slice(0, -1) || tab}
            </button>
          </div>

          {editingId && (
            <div className="card-tech space-y-3 p-5">
              <p className="font-mono text-xs text-violet-600 dark:text-cyan-400">
                {editingId === 'new' ? 'Create JSON Record' : `Edit Record (${editingId})`}
              </p>
              <textarea
                rows={16}
                className="input-field font-mono text-xs"
                value={jsonDraft}
                onChange={(e) => setJsonDraft(e.target.value)}
                spellCheck={false}
              />
              <div className="flex gap-2">
                <button type="button" onClick={() => void saveResource()} disabled={busy} className="btn-primary px-4 py-2 text-xs">
                  Save
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(null);
                    setJsonDraft('');
                  }}
                  className="btn-secondary px-4 py-2 text-xs"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          <div className="grid gap-3">
            {items.map((item) => (
              <div
                key={String(item._id)}
                className="card-tech flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center"
              >
                <div>
                  <p className="font-display text-base font-bold text-slate-900 dark:text-white">
                    {item.title || item.headline || item.slug}
                  </p>
                  <p className="font-mono text-[11px] text-slate-500">
                    /{item.slug} • {item.published ? 'published' : 'draft'}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => startEdit(item)}
                    className="btn-secondary px-3 py-1.5 text-xs"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => void deleteResource(String(item._id))}
                    className="rounded-xl border border-rose-500/30 p-2 text-rose-500 hover:bg-rose-500/10"
                    aria-label={`Delete ${item.slug}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
