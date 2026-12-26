import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import { fadeUp, VIEWPORT_ONCE } from '../../utils/motionVariants';
import { cn } from 'cn';

interface SectionTitleProps {
  as?: 'h1' | 'h2';
  fluid?: boolean;
  className?: string;
  children: ReactNode;
}

export function SectionTitle({
  as: Tag = 'h2',
  fluid = false,
  className = '',
  children,
}: SectionTitleProps) {
  const sizeClasses = fluid
    ? 'text-4xl sm:text-5xl lg:text-6xl xl:text-[4.25rem]'
    : 'text-3xl sm:text-4xl lg:text-5xl';

  const MotionTag = Tag === 'h1' ? motion.h1 : motion.h2;

  return (
    <MotionTag
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      className={cn(
        'm-0 font-display font-semibold leading-[1.06] tracking-[-0.03em] text-neutral-100',
        sizeClasses,
        className,
      )}
    >
      {children}
    </MotionTag>
  );
}
