import type { ReactNode } from 'react';
import { cn } from 'cn';

interface EyebrowProps {
  children: ReactNode;
  className?: string;
  tone?: 'brand' | 'light';
}

const TONE_CLASSES = {
  brand: 'text-brand-text',
  light: 'text-neutral-400',
} as const;

export function Eyebrow({ children, className = '', tone = 'light' }: EyebrowProps) {
  return (
    <p
      className={cn(
        'm-0 mb-4 font-mono text-xs font-medium uppercase tracking-[0.14em]',
        TONE_CLASSES[tone],
        className,
      )}
    >
      {children}
    </p>
  );
}
