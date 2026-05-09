import Link from 'next/link';
import { Plus, GitBranch, Shield, Zap } from 'lucide-react';

const actions = [
  { href: '/assets/new', label: 'Thêm tài sản', icon: Plus, color: 'bg-blue-500' },
  { href: '/graph', label: 'Xem đồ thị', icon: GitBranch, color: 'bg-purple-500' },
  { href: '/risks', label: 'Kiểm tra rủi ro', icon: Shield, color: 'bg-orange-500' },
  { href: '/incidents', label: 'Mô phỏng sự cố', icon: Zap, color: 'bg-red-500' },
];

export function QuickActionsCard() {
  return (
    <div className="grid grid-cols-2 gap-3">
      {actions.map((action) => (
        <Link
          key={action.href}
          href={action.href}
          className="flex items-center gap-3 rounded-lg border border-slate-200 p-3 transition-colors hover:bg-slate-50"
        >
          <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${action.color}`}>
            <action.icon className="h-4 w-4 text-white" />
          </div>
          <span className="text-sm font-medium text-slate-700">{action.label}</span>
        </Link>
      ))}
    </div>
  );
}
