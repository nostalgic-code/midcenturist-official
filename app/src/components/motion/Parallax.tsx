'use client';

import { useRef, type CSSProperties, type ReactNode } from 'react';
import { gsap, useGSAP, prefersReducedMotion } from '@/lib/gsap';

/** A masked frame whose content drifts as the page scrolls. */
export function Parallax({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  const frame = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    if (prefersReducedMotion()) return;
    gsap.fromTo(
      inner.current,
      { yPercent: -7 },
      { yPercent: 7, ease: 'none', scrollTrigger: { trigger: frame.current, start: 'top bottom', end: 'bottom top', scrub: true } },
    );
  });
  return (
    <div ref={frame} className="par" style={style}>
      <div ref={inner} className="par__inner">{children}</div>
    </div>
  );
}
