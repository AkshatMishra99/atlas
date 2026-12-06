'use client';

import { useEffect, useRef, type ReactElement, type ReactNode } from 'react';

interface RouteProgressProps {
  readonly children: ReactNode;
  readonly className?: string;
}

/**
 * Exposes how far the visitor has ridden this route as --route-progress
 * (0..1), measured against a reading line 40% down the viewport. The marker
 * that rides the line is pure CSS; this only feeds it the position.
 */
export function RouteProgress({ children, className }: RouteProgressProps): ReactElement {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;

    if (!element) {
      return;
    }

    let frame = 0;

    const update = (): void => {
      frame = 0;
      const rect = element.getBoundingClientRect();
      const readingLine = window.innerHeight * 0.4;
      const progress = (readingLine - rect.top) / Math.max(rect.height, 1);
      element.style.setProperty('--route-progress', Math.min(1, Math.max(0, progress)).toFixed(4));
    };

    const schedule = (): void => {
      if (frame === 0) {
        frame = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  return (
    <div className={className} ref={ref}>
      {children}
    </div>
  );
}
