import { useEffect, useMemo, useRef } from 'react';
import { animate, motion, useInView, useReducedMotion } from 'motion/react';
import { EASE_OUT_EXPO, gridItem } from '../../utils/motionVariants';
import { cn } from 'cn';

interface StatCardProps {
  label: string;
  value: string;
  className?: string;
  valueClassName?: string;
}

function parseStatValue(value: string) {
  const match = value.match(/^([^\d]*)([\d ]+)(.*)$/);
  if (!match) {
    return null;
  }
  const prefix = match[1];
  const matchedNumber = match[2];
  const trailingSpace = matchedNumber.match(/\s+$/)?.[0] ?? '';
  const rawNumber = matchedNumber.trim();
  const suffix = `${trailingSpace}${match[3]}`;
  const useSpaceGrouping = rawNumber.includes(' ');
  const target = Number.parseInt(rawNumber.replace(/\s+/g, ''), 10);
  if (Number.isNaN(target)) {
    return null;
  }
  return { prefix, target, suffix, useSpaceGrouping };
}

function formatNumber(n: number, useSpaceGrouping: boolean): string {
  const rounded = Math.round(n).toString();
  if (!useSpaceGrouping) return rounded;
  return rounded.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

export function StatCard({ label, value, className = '', valueClassName = '' }: StatCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const valueRef = useRef<HTMLElement | null>(null);
  const isInView = useInView(ref, { once: true });
  const prefersReducedMotion = useReducedMotion();
  const parsed = useMemo(() => parseStatValue(value), [value]);

  useEffect(() => {
    if (!parsed || !isInView) return;
    if (prefersReducedMotion) {
      if (valueRef.current) valueRef.current.textContent = value;
      return;
    }

    const controls = animate(0, parsed.target, {
      duration: 1.0,
      ease: EASE_OUT_EXPO,
      onUpdate: (latest) => {
        if (valueRef.current) {
          valueRef.current.textContent =
            `${parsed.prefix}${formatNumber(latest, parsed.useSpaceGrouping)}${parsed.suffix}`;
        }
      },
    });

    return () => controls.stop();
  }, [isInView, parsed, prefersReducedMotion, value]);

  return (
    <motion.div
      ref={ref}
      variants={gridItem}
      className={cn(
        'border border-white/10 bg-surface-card p-6 sm:p-7 flex flex-col justify-between gap-4',
        className,
      )}
    >
      <strong
        ref={valueRef}
        className={cn(
          'block font-mono font-semibold tabular-nums text-3xl sm:text-4xl lg:text-[2.75rem] leading-none tracking-tight text-neutral-100',
          valueClassName,
        )}
      >
        {value}
      </strong>
      <p className="m-0 text-sm leading-snug text-neutral-400">{label}</p>
    </motion.div>
  );
}
