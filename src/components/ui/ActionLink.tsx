import { Link, type LinkProps } from 'react-router-dom';
import type { ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { cn } from 'cn';
import { Button as ShadcnButton } from './button';

interface ActionLinkProps extends LinkProps {
  children: ReactNode;
  className?: string;
  fullWidth?: boolean;
  variant?: 'primary' | 'secondary' | 'white';
  size?: 'sm' | 'default' | 'lg' | 'xl';
  showArrow?: boolean;
}

const VARIANT_MAP = {
  primary: 'bg-brand text-white border border-brand hover:bg-brand-hover hover:border-brand-hover',
  secondary:
    'bg-transparent text-neutral-100 border border-white/20 hover:border-white/45 hover:bg-white/[0.04]',
  white:
    'bg-neutral-100 text-[#090a0d] border border-neutral-100 hover:bg-white hover:border-white',
} as const;

export function ActionLink({
  to,
  children,
  className = '',
  fullWidth = false,
  variant = 'secondary',
  size = 'lg',
  showArrow = true,
  ...rest
}: ActionLinkProps) {
  return (
    <ShadcnButton
      asChild
      variant="ghost"
      size={size}
      className={cn(
        'group rounded-none font-semibold tracking-tight !no-underline transition-colors duration-150',
        VARIANT_MAP[variant],
        fullWidth ? 'w-full justify-between' : 'justify-center',
        className,
      )}
    >
      <Link to={to} {...rest}>
        <span>{children}</span>
        {showArrow && (
          <ArrowUpRight
            aria-hidden="true"
            className="size-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            strokeWidth={2}
          />
        )}
      </Link>
    </ShadcnButton>
  );
}
