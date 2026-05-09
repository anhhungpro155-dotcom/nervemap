'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { PlayCircle, RotateCcw, BookOpen, CheckCircle } from 'lucide-react';
import { resetDemoAction } from '@/app/actions';

const demoScript = `# Demo Script: NerveMap

## Bước 1: Xem Dashboard (2 phút)
- Mở /dashboard
- Chỉ ra: Resilience Score = XX/100
- Đếm 4+ critical risks
- Xem tài sản sắp hết hạn (domain lotusdesk.io)

## Bước 2: Xem Graph (2 phút)
- Mở /graph
- Chỉ ra: 30+ nodes, dependency chains
- Node đỏ = có critical risk
- Person node viền đứt = former employee

## Bước 3: Fix Risk (2 phút)
- Mở /risks → Critical column
- Click R003 "Admin without MFA"
- Giả lập: enable MFA cho Founder
- Quay lại Dashboard → Score tăng

## Bước 4: Incident Simulator (2 phút)
- Mở /incidents
- Chọn "Founder mất MFA"
- Chọn asset: Google Workspace
- Xem runbook generated

## Bước 5: Export (1 phút)
- Mở runbook → "In/PDF"
- Hoặc "Copy Markdown"
`;

export default function DemoPage() {
  const [showScript, setShowScript] = useState(false);
  const [seeding, setSeeding] = useState(false);

  const handleSeed = async () => {
    setSeeding(true);
    await resetDemoAction();
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Demo</h2>
        <p className="text-sm text-slate-500">
          Quản lý dữ liệu demo và xem hướng dẫn demo
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Seed Data */}
        <Card title="Dữ liệu mẫu">
          <div className="space-y-4">
            <p className="text-sm text-slate-600">
              Tạo dữ liệu mẫu cho tổ chức &quot;LotusDesk SaaS&quot; với 7 nhân sự, 16+ tài sản, và nhiều rủi ro.
            </p>
            <div className="flex gap-3">
              <Button onClick={handleSeed} disabled={seeding}>
                <PlayCircle className="mr-2 h-4 w-4" />
                {seeding ? 'Đang tạo...' : 'Tạo dữ liệu mẫu'}
              </Button>
              <Button variant="secondary" onClick={handleSeed} disabled={seeding}>
                <RotateCcw className="mr-2 h-4 w-4" />
                Đặt lại dữ liệu
              </Button>
            </div>
          </div>
        </Card>

        {/* Demo Script */}
        <Card title="Hướng dẫn demo">
          <div className="space-y-4">
            <p className="text-sm text-slate-600">
              Hướng dẫn step-by-step để demo NerveMap cho người xem.
            </p>
            <Button variant="secondary" onClick={() => setShowScript(!showScript)}>
              <BookOpen className="mr-2 h-4 w-4" />
              {showScript ? 'Ẩn hướng dẫn' : 'Xem hướng dẫn demo'}
            </Button>
          </div>
        </Card>
      </div>

      {/* Demo Script Content */}
      {showScript && (
        <Card title="Demo Script">
          <div className="prose prose-sm max-w-none">
            {demoScript.split('\n').map((line, i) => {
              if (line.startsWith('# ')) {
                return <h1 key={i} className="text-xl font-bold text-slate-900 mt-6 mb-3">{line.replace('# ', '')}</h1>;
              }
              if (line.startsWith('## ')) {
                return <h2 key={i} className="text-lg font-semibold text-slate-900 mt-4 mb-2">{line.replace('## ', '')}</h2>;
              }
              if (line.startsWith('- ')) {
                return <li key={i} className="ml-4 text-sm text-slate-700">{line.replace('- ', '')}</li>;
              }
              if (line.trim() === '') return <br key={i} />;
              return <p key={i} className="text-sm text-slate-700">{line}</p>;
            })}
          </div>
        </Card>
      )}

      {/* Acceptance Criteria */}
      <Card title="Acceptance Criteria">
        <div className="space-y-2">
          {[
            'Fresh install hiện demo org ngay',
            'Graph render tối thiểu 30 nodes, 35 edges',
            'Risk engine deterministic critical/high/medium',
            'Fix MFA/backup admin/owner → risk score thay đổi',
            'Incident simulator generate runbook với action steps',
            'Runbook readable bởi non-technical founder',
            'README có problem, solution, architecture, screenshots',
          ].map((criteria, i) => (
            <div key={i} className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-green-600" />
              <span className="text-sm text-slate-700">{criteria}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
