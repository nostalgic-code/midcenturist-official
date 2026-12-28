import Link from 'next/link';
import type { CSSProperties, MouseEventHandler, ReactNode } from 'react';

type Props = {
  children: ReactNode;
  href?: string;
  variant?: 'solid' | 'outline' | 'light' | 'outline-light';
  onClick?: MouseEventHandler;
  type?: 'button' | 'submit';
  disabled?: boolean;
  className?: string;
  style?: CSSProperties;
};

const isExternal = (href: string) => /^(https?:|mailto:|tel:)/.test(href);

/** Pill button. Renders a Next link, a plain anchor (external) or a button. */
export function Button({ children, href, variant = 'solid', onClick, type = 'button', disabled, className = '', style }: Props) {
  const cls = `btn btn--${variant} ${className}`.trim();
  if (href && isExternal(href)) {
    return (
      <a className={cls} href={href} style={style} onClick={onClick}>
        {children}
      </a>
    );
  }
  if (href) {
    return (
      <Link className={cls} href={href} style={style} onClick={onClick}>
        {children}
      </Link>
    );
  }
  return (
    <button className={cls} type={type} disabled={disabled} style={style} onClick={onClick}>
      {children}
    </button>
  );
}
