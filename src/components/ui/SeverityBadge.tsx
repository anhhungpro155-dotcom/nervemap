import { Badge } from './Badge';
import type { Severity } from '@/lib/types';

interface SeverityBadgeProps {
  severity: Severity;
}

const labels: Record<Severity, string> = {
  critical: 'Critical',
  high: 'High',
  medium: 'Medium',
  low: 'Low',
};

export function SeverityBadge({ severity }: SeverityBadgeProps) {
  return <Badge variant={severity}>{labels[severity]}</Badge>;
}
