import { BookOpen, Zap } from 'lucide-react';
import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

export default function RunbooksPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Runbook</h2>
          <p className="text-sm text-slate-500">
            Runbook được tạo từ Incident Simulator
          </p>
        </div>
        <Link href="/incidents">
          <Button>
            <Zap className="mr-2 h-4 w-4" />
            Mô phỏng sự cố mới
          </Button>
        </Link>
      </div>

      <Card>
        <div className="flex flex-col items-center gap-4 py-12 text-center">
          <BookOpen className="h-12 w-12 text-slate-300" />
          <div>
            <p className="text-sm font-medium text-slate-900">Chưa có runbook nào</p>
            <p className="mt-1 text-xs text-slate-500">
              Chạy Incident Simulator để tạo runbook xử lý sự cố
            </p>
          </div>
          <Link href="/incidents">
            <Button variant="secondary" size="sm">
              Đến Incident Simulator
            </Button>
          </Link>
        </div>
      </Card>
    </div>
  );
}
