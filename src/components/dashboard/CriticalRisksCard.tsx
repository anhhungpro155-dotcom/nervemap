import Link from 'next/link';
import { AlertTriangle, ArrowRight } from 'lucide-react';
import type { Risk } from '@/lib/types';
import { SeverityBadge } from '@/components/ui/SeverityBadge';

interface CriticalRisksCardProps {
  risks: Risk[];
}

export function CriticalRisksCard({ risks }: CriticalRisksCardProps) {
  const criticalRisks = risks.filter((r) => r.severity === 'critical' && r.status === 'open').slice(0, 5);

  return (
    <div className="space-y-3">
      {criticalRisks.length === 0 ? (
        <p className="text-sm text-slate-500">Không có rủi ro critical nào</p>
      ) : (
        criticalRisks.map((risk) => (
          <div
            key={risk.id}
            className="flex items-start gap-3 rounded-lg border border-red-100 bg-red-50 p-3"
          >
            <AlertTriangle className="mt-0.5 h-4 w-4 flex-shrink-0 text-red-600" />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-red-600">{risk.rule_id}</span>
                <SeverityBadge severity={risk.severity} />
              </div>
              <p className="mt-1 text-sm font-medium text-slate-900 line-clamp-2">
                {risk.title}
              </p>
            </div>
          </div>
        ))
      )}

      {risks.length > 0 && (
        <Link
          href="/risks"
          className="flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-700"
        >
          Xem tất cả rủi ro
          <ArrowRight className="h-4 w-4" />
        </Link>
      )}
    </div>
  );
}
