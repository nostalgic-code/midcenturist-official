'use client';

import type { RefObject } from 'react';
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from '@/lib/gsap';

type Options = {
  /** Loop forever. The track must then render its items twice. */
  loop?: boolean;
  /** Auto-drift speed in px per second (0 = no drift). */
  speed?: number;
  /** Slow to a stop while the pointer is over the row. */
  pauseOnHover?: boolean;
  /** Hold the row in place while the page scroll pushes it sideways. */
  pin?: boolean;
};

/**
 * A horizontal row that drifts on its own, can be dragged with momentum and,
 * optionally, is pinned and driven by the page scroll.
 * `deps` should change whenever the items in the track change.
 */
export function useDragLoop(
  rowRef: RefObject<HTMLElement | null>,
  trackRef: RefObject<HTMLElement | null>,
  { loop = true, speed = 70, pauseOnHover = true, pin = false }: Options = {},
  deps: unknown[] = [],
) {
  useGSAP(
    () => {
      const row = rowRef.current;
      const trk = trackRef.current;
      if (!row || !trk || prefersReducedMotion()) return;

      Object.assign(row.style, { overflowX: 'hidden', touchAction: 'pan-y', userSelect: 'none' });
      const S = { pos: 0, vel: -speed, down: false, hover: false, moved: 0, lx: 0, lt: 0 };

      // width of one set of items when looping
      const half = () => {
        const kids = trk.children;
        const n = kids.length;
        if (!loop || n < 2) return 0;
        return (kids[n / 2] as HTMLElement).offsetLeft - (kids[0] as HTMLElement).offsetLeft;
      };
      const overflow = () => Math.max(0, trk.scrollWidth - row.clientWidth);

      const tick = (_time: number, delta: number) => {
        const dt = Math.min(delta || 16, 50) / 1000;
        if (!S.down) {
          const target = loop && !(pauseOnHover && S.hover) ? -speed : 0;
          S.vel += (target - S.vel) * Math.min(1, dt * 3);
          S.pos += S.vel * dt;
        }
        const h = half();
        if (h > 0) {
          while (S.pos <= -h) S.pos += h;
          while (S.pos > 0) S.pos -= h;
        } else {
          S.pos = Math.max(-overflow(), Math.min(0, S.pos));
        }
        gsap.set(trk, { x: S.pos });
      };
      gsap.ticker.add(tick);

      const down = (e: PointerEvent) => {
        if (e.button) return;
        S.down = true;
        S.moved = 0;
        S.lx = e.clientX;
        S.lt = performance.now();
      };
      const move = (e: PointerEvent) => {
        if (!S.down) return;
        const now = performance.now();
        const dx = e.clientX - S.lx;
        S.pos += dx;
        S.moved += Math.abs(dx);
        S.vel = S.vel * 0.5 + (dx / Math.max(1, now - S.lt)) * 500;
        S.lx = e.clientX;
        S.lt = now;
      };
      const up = () => {
        if (!S.down) return;
        S.down = false;
      };
      // a drag must not also count as a click on the card underneath
      const click = (e: MouseEvent) => {
        if (S.moved > 8) {
          e.preventDefault();
          e.stopPropagation();
        }
      };
      const noDrag = (e: Event) => e.preventDefault();
      const enter = () => (S.hover = true);
      const leave = () => (S.hover = false);

      row.addEventListener('pointerdown', down);
      window.addEventListener('pointermove', move);
      window.addEventListener('pointerup', up);
      window.addEventListener('pointercancel', up);
      row.addEventListener('click', click, true);
      row.addEventListener('dragstart', noDrag);
      row.addEventListener('mouseenter', enter);
      row.addEventListener('mouseleave', leave);

      if (pin) {
        let last = 0;
        const dist = () => half() || overflow();
        ScrollTrigger.create({
          trigger: row,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          refreshPriority: 1,
          start: () => (row.offsetHeight + 130 < window.innerHeight ? 'center center' : 'top 92px'),
          end: () => '+=' + Math.max(1, dist()),
          onRefresh: (self) => (last = self.progress),
          onUpdate: (self) => {
            S.pos -= (self.progress - last) * dist();
            last = self.progress;
          },
        });
      }

      return () => {
        gsap.ticker.remove(tick);
        row.removeEventListener('pointerdown', down);
        window.removeEventListener('pointermove', move);
        window.removeEventListener('pointerup', up);
        window.removeEventListener('pointercancel', up);
        row.removeEventListener('click', click, true);
        row.removeEventListener('dragstart', noDrag);
        row.removeEventListener('mouseenter', enter);
        row.removeEventListener('mouseleave', leave);
      };
    },
    { dependencies: [loop, speed, pauseOnHover, pin, ...deps], revertOnUpdate: true },
  );
}
