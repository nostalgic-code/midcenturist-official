import Image from 'next/image';
import type { CSSProperties } from 'react';

type Props = {
  /** Path under /public. Leave empty to show a labelled grey block. */
  src?: string;
  alt?: string;
  /** Text shown on the grey block while there is no image. */
  label: string;
  tone?: string;
  dark?: boolean;
  className?: string;
  style?: CSSProperties;
  sizes?: string;
  /** Which part of the photo to keep when it is cropped, e.g. 'center 70%'. */
  position?: string;
};

/**
 * Every picture on the site goes through this component.
 * With `src` it renders an optimised image; without, a placeholder block,
 * so layouts hold their shape before photography exists.
 */
export function Media({ src, alt = '', label, tone, dark, className = '', style, sizes = '100vw', position }: Props) {
  if (src) {
    return (
      <div className={`media ${className}`.trim()} style={style}>
        <Image src={src} alt={alt} fill sizes={sizes} draggable={false} style={{ objectFit: 'cover', objectPosition: position }} />
      </div>
    );
  }
  return (
    <div className={`ph ${dark ? 'ph--dark' : ''} ${className}`.trim()} style={{ background: tone, ...style }}>
      Photo &middot; {label}
    </div>
  );
}
