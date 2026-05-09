'use client';

import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { createAssetAction } from '@/app/actions';
import type { Person } from '@/lib/types';

const typeOptions = [
  { value: 'domain', label: 'Domain' },
  { value: 'dns', label: 'DNS' },
  { value: 'hosting', label: 'Hosting' },
  { value: 'database', label: 'Database' },
  { value: 'repo', label: 'Repository' },
  { value: 'saas', label: 'SaaS' },
  { value: 'payment', label: 'Payment' },
  { value: 'ai_agent', label: 'AI Agent' },
  { value: 'api_key', label: 'API Key' },
  { value: 'backup', label: 'Backup' },
  { value: 'email', label: 'Email' },
  { value: 'communication', label: 'Communication' },
  { value: 'automation', label: 'Automation' },
];

const criticalityOptions = [
  { value: 'critical', label: 'Critical' },
  { value: 'high', label: 'High' },
  { value: 'medium', label: 'Medium' },
  { value: 'low', label: 'Low' },
];

interface AssetFormProps {
  people: Person[];
}

export function AssetForm({ people }: AssetFormProps) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [pending, setPending] = useState(false);

  const ownerOptions = people.map((p) => ({
    value: p.id,
    label: `${p.name} (${p.role})`,
  }));

  const handleSubmit = async (formData: FormData) => {
    setErrors({});
    setPending(true);
    try {
      const result = await createAssetAction(formData);
      if (result?.error) {
        setErrors(result.error);
      }
    } finally {
      setPending(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="flex items-center gap-3">
        <Link href="/assets" className="text-slate-400 hover:text-slate-600">
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Thêm tài sản mới</h2>
          <p className="text-sm text-slate-500">Thêm tài sản công nghệ vào hệ thống</p>
        </div>
      </div>

      <Card>
        <form action={handleSubmit} className="space-y-4">
          <Input
            label="Tên tài sản"
            name="name"
            placeholder="VD: lotusdesk.io, Supabase Production..."
            error={errors.name}
            required
          />

          <Select
            label="Loại tài sản"
            name="type"
            options={typeOptions}
            error={errors.type}
          />

          <Select
            label="Mức quan trọng"
            name="criticality"
            options={criticalityOptions}
            error={errors.criticality}
          />

          <Select
            label="Owner"
            name="owner_person_id"
            options={ownerOptions}
            error={errors.owner_person_id}
            required
          />

          <Input
            label="Ngày hết hạn"
            name="expiry_date"
            type="date"
            error={errors.expiry_date}
          />

          <div className="space-y-1">
            <label htmlFor="notes" className="block text-sm font-medium text-slate-700">
              Ghi chú
            </label>
            <textarea
              id="notes"
              name="notes"
              rows={3}
              className="block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm shadow-sm placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              placeholder="Thông tin thêm về tài sản..."
            />
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <Link href="/assets">
              <Button variant="secondary" type="button">Hủy</Button>
            </Link>
            <Button type="submit" disabled={pending}>
              {pending ? 'Đang tạo...' : 'Tạo tài sản'}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
