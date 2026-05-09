'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Package,
  Users,
  GitBranch,
  AlertTriangle,
  Zap,
  BookOpen,
  Bot,
  PlayCircle,
  Shield,
} from 'lucide-react';
import { classNames } from '@/lib/utils';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/assets', label: 'Tài sản', icon: Package },
  { href: '/people', label: 'Nhân sự', icon: Users },
  { href: '/graph', label: 'Đồ thị', icon: GitBranch },
  { href: '/risks', label: 'Rủi ro', icon: AlertTriangle },
  { href: '/incidents', label: 'Sự cố', icon: Zap },
  { href: '/runbooks', label: 'Runbook', icon: BookOpen },
  { href: '/agents', label: 'AI/Bot', icon: Bot },
  { href: '/demo', label: 'Demo', icon: PlayCircle },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sidebar flex w-[var(--sidebar-width)] flex-col border-r border-slate-200 bg-white">
      {/* Logo */}
      <div className="flex h-[var(--header-height)] items-center gap-2 border-b border-slate-200 px-4">
        <Shield className="h-6 w-6 text-blue-600" />
        <span className="text-lg font-bold text-slate-900">NerveMap</span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 px-3 py-4">
        {navItems.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
          return (
            <Link
              key={item.href}
              href={item.href}
              className={classNames(
                'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-blue-50 text-blue-700'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              )}
            >
              <item.icon className="h-5 w-5 flex-shrink-0" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="border-t border-slate-200 p-4">
        <p className="text-xs text-slate-400">NerveMap MVP v0.1</p>
      </div>
    </aside>
  );
}
