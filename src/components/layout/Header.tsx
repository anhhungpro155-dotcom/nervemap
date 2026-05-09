'use client';

import { usePathname } from 'next/navigation';

const pageTitles: Record<string, string> = {
  '/dashboard': 'Dashboard',
  '/assets': 'Tài sản',
  '/people': 'Nhân sự',
  '/graph': 'Đồ thị phụ thuộc',
  '/risks': 'Rủi ro',
  '/incidents': 'Mô phỏng sự cố',
  '/runbooks': 'Runbook',
  '/agents': 'AI / Bot Registry',
  '/demo': 'Demo',
};

export function Header() {
  const pathname = usePathname();
  const title = pageTitles[pathname] || 'NerveMap';

  return (
    <header className="header flex h-[var(--header-height)] items-center justify-between border-b border-slate-200 bg-white px-6">
      <div className="flex items-center gap-3">
        <h1 className="text-lg font-semibold text-slate-900">{title}</h1>
      </div>
      <div className="flex items-center gap-4">
        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
          LotusDesk SaaS
        </span>
      </div>
    </header>
  );
}
