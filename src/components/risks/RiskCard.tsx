import type { Risk, Asset } from '@/lib/types';
import { SeverityBadge } from '@/components/ui/SeverityBadge';
import { Badge } from '@/components/ui/Badge';
import { AlertTriangle, ExternalLink } from 'lucide-react';
import Link from 'next/link';

interface RiskCardProps {
  risk: Risk;
  asset?: Asset;
}

export function RiskCard({ risk, asset }: RiskCardProps) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md">
      <div className="mb-2 flex items-center gap-2">
        <Badge variant="default">{risk.rule_id}</Badge>
        <SeverityBadge severity={risk.severity} />
      </div>

      <p className="text-sm font-medium text-slate-900 line-clamp-2">
        {risk.title}
      </p>

      {asset && (
        <div className="mt-2 flex items-center gap-1 text-xs text-slate-500">
          <AlertTriangle className="h-3 w-3" />
          <span>{asset.name}</span>
        </div>
      )}

      <p className="mt-2 text-xs text-slate-600 line-clamp-2">
        {risk.recommendation}
      </p>

      {asset && (
        <Link
          href={`/assets`}
          className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-blue-600 hover:text-blue-700"
        >
          Xem tài sản
          <ExternalLink className="h-3 w-3" />
        </Link>
      )}
    </div>
  );
}
