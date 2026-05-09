'use client';

import type { Risk, Asset, Severity } from '@/lib/types';
import { RiskCard } from './RiskCard';

interface RiskBoardProps {
  risks: Risk[];
  assets: Asset[];
}

const severityOrder: Severity[] = ['critical', 'high', 'medium', 'low'];

const severityLabels: Record<Severity, string> = {
  critical: 'Critical',
  high: 'High',
  medium: 'Medium',
  low: 'Low',
};

const severityColors: Record<Severity, string> = {
  critical: 'bg-red-100 text-red-800 border-red-200',
  high: 'bg-orange-100 text-orange-800 border-orange-200',
  medium: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  low: 'bg-blue-100 text-blue-800 border-blue-200',
};

export function RiskBoard({ risks, assets }: RiskBoardProps) {
  const assetMap = new Map(assets.map((a) => [a.id, a]));

  const grouped = new Map<Severity, Risk[]>();
  for (const severity of severityOrder) {
    grouped.set(
      severity,
      risks.filter((r) => r.severity === severity && r.status === 'open')
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-4">
      {severityOrder.map((severity) => {
        const severityRisks = grouped.get(severity) ?? [];

        return (
          <div key={severity} className="space-y-3">
            <div className={`rounded-lg border px-3 py-2 text-center text-sm font-semibold ${severityColors[severity]}`}>
              {severityLabels[severity]} ({severityRisks.length})
            </div>
            <div className="space-y-3">
              {severityRisks.map((risk) => (
                <RiskCard
                  key={risk.id}
                  risk={risk}
                  asset={risk.asset_id ? assetMap.get(risk.asset_id) : undefined}
                />
              ))}
              {severityRisks.length === 0 && (
                <p className="py-4 text-center text-xs text-slate-400">
                  Không có rủi ro
                </p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
