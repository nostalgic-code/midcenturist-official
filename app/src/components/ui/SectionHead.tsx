import type { ReactNode } from 'react';
import { Reveal } from '@/components/motion/Reveal';

type Props = {
  /** Heading content; wrap the light half in <span className="light">. */
  title: ReactNode;
  /** Link, count or note on the right. */
  aside?: ReactNode;
  /** Draw a rule above the heading. */
  ruled?: boolean;
  small?: boolean;
};

/** Large lowercase section heading with an optional item on the right. */
export function SectionHead({ title, aside, ruled, small }: Props) {
  return (
    <Reveal className={`section-head ${ruled ? 'section-head--ruled' : ''}`}>
      <h2 className={small ? 'h2 h2--sm' : 'h2'}>{title}</h2>
      {aside}
    </Reveal>
  );
}
