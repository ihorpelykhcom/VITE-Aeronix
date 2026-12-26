import type { ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Button } from '../ui/button';

interface SubmitButtonProps {
  children?: ReactNode;
  disabled?: boolean;
}

export function SubmitButton({
  children = 'Надіслати запит',
  disabled = false,
}: SubmitButtonProps) {
  return (
    <Button
      type="submit"
      disabled={disabled}
      variant="default"
      size="xl"
      className="w-full rounded-none bg-brand text-white hover:bg-brand-hover disabled:opacity-75 justify-between"
    >
      <span>{children}</span>
      {!disabled && <ArrowUpRight aria-hidden="true" className="size-4" strokeWidth={2} />}
    </Button>
  );
}
