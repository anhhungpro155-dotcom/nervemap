import { Clock, AlertCircle } from 'lucide-react';
import type { Asset } from '@/lib/types';
import { daysUntil, formatDate } from '@/lib/utils';

interface ExpiringAssetsCardProps {
  assets: Asset[];
}

export function ExpiringAssetsCard({ assets }: ExpiringAssetsCardProps) {
  const expiring = assets
    .filter((a) => {
      const days = daysUntil(a.expiry_date);
      return days !== null && days <= 30;
    })
    .sort((a, b) => (daysUntil(a.expiry_date) ?? 999) - (daysUntil(b.expiry_date) ?? 999));

  if (expiring.length === 0) {
    return <p className="text-sm text-slate-500">Không có tài sản sắp hết hạn</p>;
  }

  return (
    <div className="space-y-3">
      {expiring.map((asset) => {
        const days = daysUntil(asset.expiry_date);
        const isUrgent = days !== null && days <= 14;

        return (
          <div
            key={asset.id}
            className={`flex items-center gap-3 rounded-lg border p-3 ${
              isUrgent
                ? 'border-red-200 bg-red-50'
                : 'border-amber-200 bg-amber-50'
            }`}
          >
            {isUrgent ? (
              <AlertCircle className="h-4 w-4 flex-shrink-0 text-red-600" />
            ) : (
              <Clock className="h-4 w-4 flex-shrink-0 text-amber-600" />
            )}
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-slate-900">{asset.name}</p>
              <p className="text-xs text-slate-500">
                Hết hạn: {formatDate(asset.expiry_date)}
              </p>
            </div>
            <span
              className={`text-sm font-bold ${
                isUrgent ? 'text-red-600' : 'text-amber-600'
              }`}
            >
              {days} ngày
            </span>
          </div>
        );
      })}
    </div>
  );
}
