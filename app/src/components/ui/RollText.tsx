import type { ReactNode } from 'react';

/** Label that rolls up to a copy of itself when its parent link or button is hovered. */
export function RollText({ children }: { children: ReactNode }) {
  return (
    <span className="rl">
      <span>{children}</span>
      <span aria-hidden="true">{children}</span>
    </span>
  );
}
