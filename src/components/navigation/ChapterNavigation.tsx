'use client';

import { useEffect, useRef, useState } from 'react';
import type { ChapterId, ChapterNavItem, ChapterSurfaceTheme } from '@/content';

export interface ChapterNavigationProps {
  items: readonly ChapterNavItem[];
  ariaLabel?: string;
}

export function ChapterNavigation({
  items,
  ariaLabel = 'Chapter navigation',
}: ChapterNavigationProps) {
  const defaultId: ChapterId = items[0]?.id ?? 'profile';
  const [activeChapterId, setActiveChapterId] = useState<ChapterId>(defaultId);
  const visibilityMapRef = useRef<Map<ChapterId, number>>(new Map());

  useEffect(() => {
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const validIds = new Set<ChapterId>(items.map((item) => item.id));
    const visibilityMap = visibilityMapRef.current;
    visibilityMap.clear();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id as ChapterId;
          if (!validIds.has(id)) continue;
          visibilityMap.set(id, entry.isIntersecting ? entry.intersectionRatio : 0);
        }

        let bestId: ChapterId | null = null;
        let bestRatio = 0;

        for (const item of items) {
          const ratio = visibilityMap.get(item.id) ?? 0;
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = item.id;
          }
        }

        if (bestId !== null) {
          setActiveChapterId(bestId);
        }
      },
      {
        rootMargin: '-18% 0px -35% 0px',
        threshold: [0, 0.15, 0.35, 0.55, 0.75],
      },
    );

    for (const item of items) {
      const element = document.getElementById(item.id);
      if (element) {
        observer.observe(element);
      }
    }

    return () => {
      observer.disconnect();
      visibilityMap.clear();
    };
  }, [items]);

  const activeItem = items.find((item) => item.id === activeChapterId) ?? items[0];
  const surfaceTheme: ChapterSurfaceTheme = activeItem?.surfaceTheme ?? 'light';
  const isDarkSurface = surfaceTheme === 'dark';

  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-3 sm:px-4">
      <nav
        aria-label={ariaLabel}
        data-surface-theme={surfaceTheme}
        className={[
          'pointer-events-auto inline-flex max-w-full items-center gap-1 rounded-full border px-2 py-1.5 backdrop-blur-md transition-colors duration-300',
          isDarkSurface
            ? 'border-white/20 bg-slate-950/85 text-slate-100 shadow-lg shadow-black/40'
            : 'border-slate-900/15 bg-white/90 text-slate-900 shadow-lg shadow-slate-900/10',
        ].join(' ')}
      >
        {items.map((item) => {
          const isActive = item.id === activeChapterId;
          const activeStyles = isDarkSurface
            ? 'bg-cyan-400 text-slate-950 shadow-sm'
            : 'bg-slate-900 text-white shadow-sm';
          const inactiveStyles = isDarkSurface
            ? 'text-slate-200 hover:bg-white/10 hover:text-white'
            : 'text-slate-700 hover:bg-slate-900/8 hover:text-slate-950';

          return (
            <a
              key={item.id}
              href={item.href}
              aria-current={isActive ? 'location' : undefined}
              onClick={() => setActiveChapterId(item.id)}
              className={[
                'rounded-full px-3 py-1.5 text-xs font-semibold tracking-wide transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 sm:px-4 sm:text-sm',
                isDarkSurface
                  ? 'focus-visible:outline-cyan-300'
                  : 'focus-visible:outline-slate-900',
                isActive ? activeStyles : inactiveStyles,
              ].join(' ')}
            >
              {item.label}
            </a>
          );
        })}
      </nav>
    </header>
  );
}
