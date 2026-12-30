'use client';

import { MotionConfig } from 'framer-motion';
import { useEffect } from 'react';
import { captureUtmFromWindow } from '@/lib/utm';

export function Providers({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    captureUtmFromWindow();
  }, []);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
