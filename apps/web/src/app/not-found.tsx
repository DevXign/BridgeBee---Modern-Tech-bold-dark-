import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="container-page py-24 text-center">
      <p className="font-mono text-xs uppercase tracking-widest text-violet-600 dark:text-cyan-400">
        ERROR_404
      </p>
      <h1 className="mt-3 font-display text-4xl font-bold text-slate-900 dark:text-white sm:text-5xl">
        Page not found.
      </h1>
      <p className="mx-auto mt-3 max-w-md text-sm text-slate-600 dark:text-slate-400">
        The link you opened may have moved or been removed.
      </p>
      <div className="mt-7 flex justify-center gap-3">
        <Link href="/" className="btn-primary">Back Home</Link>
        <Link href="/courses" className="btn-secondary">View Courses</Link>
      </div>
    </section>
  );
}
