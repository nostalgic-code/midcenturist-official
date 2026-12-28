'use client';

import { useEffect, useId, useRef, useState } from 'react';

type Option<T extends string> = { value: T; label: string };

type Props<T extends string> = {
  value: T | '';
  options: Option<T>[];
  onChange: (value: T) => void;
  /** Accessible name, and the visible label when `showLabel` is set. */
  label: string;
  showLabel?: boolean;
  placeholder?: string;
  /** `pill` matches the filter pills; `field` matches underlined form fields. */
  variant?: 'pill' | 'field';
  align?: 'left' | 'right';
};

/** Site-styled replacement for a native <select>. */
export function Dropdown<T extends string>({
  value,
  options,
  onChange,
  label,
  showLabel,
  placeholder = 'Select',
  variant = 'pill',
  align = 'left',
}: Props<T>) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const id = useId();
  const current = options.find((o) => o.value === value);

  useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, [open]);

  return (
    <div
      ref={root}
      className={`dd dd--${variant}`}
      onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
    >
      {showLabel && (
        <span id={id} className={variant === 'field' ? 'field__label' : 'dd__label'}>
          {label}
        </span>
      )}
      <div className="dd__box">
        <button
          type="button"
          className={variant === 'pill' ? 'pill dd__btn' : 'field dd__btn'}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-label={showLabel ? undefined : label}
          aria-labelledby={showLabel ? id : undefined}
          onClick={() => setOpen((o) => !o)}
        >
          <span>{current?.label ?? placeholder}</span>
          <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
            <path d="M5 9l7 7 7-7" />
          </svg>
        </button>
        {open && (
          <div role="listbox" aria-label={label} className={`dd__list dd__list--${align}`}>
            {options.map((o) => (
              <button
                key={o.value}
                type="button"
                role="option"
                aria-selected={o.value === value}
                className={`opt ${o.value === value ? 'on' : ''}`}
                onClick={() => {
                  onChange(o.value);
                  setOpen(false);
                }}
              >
                {o.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
