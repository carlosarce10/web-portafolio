import type { ButtonHTMLAttributes } from 'react';
import { clsx } from 'clsx';

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md';
  full?: boolean;
};

export function Button({ variant = 'primary', size = 'md', full, className, ...props }: Props) {
  return (
  <button
    {...props}
    className={clsx(
      'c-btn',
      `c-btn--${variant}`,
      size === 'sm' && 'c-btn--sm',
      full && 'c-btn--full',
      className
    )}
  />
);
}
