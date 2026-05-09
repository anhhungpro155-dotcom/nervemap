import type { IncidentType } from '@/lib/incidents/simulator';
import { Shield, UserMinus, Key, Globe, Server, Bot } from 'lucide-react';

interface ScenarioSelectorProps {
  selected: IncidentType | null;
  onSelect: (scenario: IncidentType) => void;
}

const scenarios: { type: IncidentType; icon: typeof Shield; label: string; desc: string }[] = [
  { type: 'founder_mfa_lost', icon: Shield, label: 'Founder mất MFA', desc: 'Founder bị mất điện thoại, lock out toàn bộ tài khoản admin' },
  { type: 'contractor_departed', icon: UserMinus, label: 'Contractor rời nhóm', desc: 'Contractor rời đi nhưng vẫn có quyền truy cập' },
  { type: 'api_key_leak', icon: Key, label: 'API Key bị lộ', desc: 'API key bị lộ trên public repo hoặc log' },
  { type: 'domain_expiring', icon: Globe, label: 'Domain hết hạn', desc: 'Domain chính sắp hết hạn trong 12 ngày' },
  { type: 'vendor_outage', icon: Server, label: 'Vendor outage', desc: 'Nhà cung cấp chính gặp sự cố nghiêm trọng' },
  { type: 'agent_misbehaving', icon: Bot, label: 'Agent bất thường', desc: 'AI agent hoạt động ngoài scope, không có kill switch' },
];

export function ScenarioSelector({ selected, onSelect }: ScenarioSelectorProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {scenarios.map((s) => {
        const isSelected = selected === s.type;
        return (
          <button
            key={s.type}
            onClick={() => onSelect(s.type)}
            className={`flex items-start gap-3 rounded-xl border p-4 text-left transition-all ${
              isSelected
                ? 'border-blue-500 bg-blue-50 shadow-md ring-2 ring-blue-200'
                : 'border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm'
            }`}
          >
            <s.icon className={`mt-0.5 h-5 w-5 flex-shrink-0 ${isSelected ? 'text-blue-600' : 'text-slate-400'}`} />
            <div>
              <p className={`text-sm font-semibold ${isSelected ? 'text-blue-900' : 'text-slate-900'}`}>
                {s.label}
              </p>
              <p className="mt-1 text-xs text-slate-500 line-clamp-2">{s.desc}</p>
            </div>
          </button>
        );
      })}
    </div>
  );
}
