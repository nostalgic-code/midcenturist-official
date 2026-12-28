'use client';

import { useRef, type CSSProperties, type ReactNode, type RefObject } from 'react';
import { gsap, useGSAP, prefersReducedMotion } from '@/lib/gsap';

type Props = {
  as?: 'h1' | 'h2' | 'h3' | 'p';
  /** One entry per line; each line rises from behind a mask. */
  lines: ReactNode[];
  /** Play as soon as the page loads instead of when scrolled into view. */
  onLoad?: boolean;
  delay?: number;
  className?: string;
  style?: CSSProperties;
};

/** Heading whose lines slide up into view, one after another. */
export function MaskLines({ as = 'h2', lines, onLoad, delay = 0, className, style }: Props) {
  const ref = useRef<HTMLElement>(null);
  const Tag = as as 'h2';

  useGSAP(
    () => {
      if (prefersReducedMotion() || !ref.current) return;
      gsap.from(ref.current.querySelectorAll('.ln > span'), {
        yPercent: 115,
        duration: 1.2,
        ease: 'power4.out',
        stagger: 0.1,
        delay,
        scrollTrigger: onLoad ? undefined : { trigger: ref.current, start: 'top 82%' },
      });
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref as RefObject<HTMLHeadingElement>} className={className} style={style}>
      {lines.map((line, i) => (
        <span className="ln" key={i}>
          <span>{line}</span>
        </span>
      ))}
    </Tag>
  );
}
