import { classNames } from '@/lib/utils';

interface CardProps {
  title?: string;
  children: React.ReactNode;
  variant?: 'default' | 'danger' | 'warning' | 'success';
  className?: string;
  action?: React.ReactNode;
}

const borderColors = {
  default: 'border-slate-200',
  danger: 'border-red-200',
  warning: 'border-amber-200',
  success: 'border-green-200',
};

export function Card({ title, children, variant = 'default', className, action }: CardProps) {
  return (
    <div
      className={classNames(
        'rounded-xl border bg-white shadow-sm',
        borderColors[variant],
        className
      )}
    >
      {(title || action) && (
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3">
          {title && <h3 className="text-sm font-semibold text-slate-900">{title}</h3>}
          {action}
        </div>
      )}
      <div className="p-5">{children}</div>
    </div>
  );
}
