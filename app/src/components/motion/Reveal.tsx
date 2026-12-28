'use client';

import { useRef, type CSSProperties, type ReactNode, type RefObject } from 'react';
import { gsap, useGSAP, prefersReducedMotion } from '@/lib/gsap';

type Props = {
  children: ReactNode;
  as?: 'div' | 'section' | 'p' | 'nav' | 'dl';
  /** Play on page load (with this delay) instead of on scroll. */
  onLoad?: boolean;
  delay?: number;
  className?: string;
  style?: CSSProperties;
};

/** Fades its content up into place when it scrolls into view. */
export function Reveal({ children, as = 'div', onLoad, delay = 0, className, style }: Props) {
  const ref = useRef<HTMLElement>(null);
  const Tag = as as 'div';

  useGSAP(
    () => {
      if (prefersReducedMotion() || !ref.current) return;
      gsap.from(ref.current, {
        y: onLoad ? 24 : 56,
        opacity: 0,
        duration: onLoad ? 0.9 : 1.1,
        ease: 'power3.out',
        delay,
        scrollTrigger: onLoad ? undefined : { trigger: ref.current, start: 'top 90%' },
      });
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref as RefObject<HTMLDivElement>} className={className} style={style}>
      {children}
    </Tag>
  );
}
