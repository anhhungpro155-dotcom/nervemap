import { classNames } from '@/lib/utils';

interface BadgeProps {
  variant?: 'critical' | 'high' | 'medium' | 'low' | 'default';
  children: React.ReactNode;
  className?: string;
}

const styles = {
  critical: 'bg-[var(--color-critical-bg)] text-[var(--color-critical-text)]',
  high: 'bg-[var(--color-high-bg)] text-[var(--color-high-text)]',
  medium: 'bg-[var(--color-medium-bg)] text-[var(--color-medium-text)]',
  low: 'bg-[var(--color-low-bg)] text-[var(--color-low-text)]',
  default: 'bg-slate-100 text-slate-700',
};

export function Badge({ variant = 'default', children, className }: BadgeProps) {
  return (
    <span
      className={classNames(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
        styles[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
