'use client';

import { useRef } from 'react';

export function SpotlightCard({
  children,
  className = '',
  glowColor = 'rgba(0, 229, 255, 0.14)',
}: {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  function handleMove(e: React.PointerEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--my', `${e.clientY - rect.top}px`);
  }

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      className={`spotlight-surface group relative overflow-hidden ${className}`}
      style={{ '--spot-color': glowColor } as React.CSSProperties}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(380px circle at var(--mx, 50%) var(--my, 50%), var(--spot-color), transparent 62%)',
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
