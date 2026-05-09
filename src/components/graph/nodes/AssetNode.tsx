import { Handle, Position, type NodeProps } from '@xyflow/react';
import {
  Globe, Server, Database, GitBranch, CreditCard, Bot, Key,
  HardDrive, Mail, MessageSquare, Cpu, Zap, Package,
} from 'lucide-react';

const typeIcons: Record<string, typeof Globe> = {
  domain: Globe,
  dns: Server,
  hosting: Server,
  database: Database,
  repo: GitBranch,
  saas: Package,
  payment: CreditCard,
  ai_agent: Bot,
  api_key: Key,
  backup: HardDrive,
  email: Mail,
  communication: MessageSquare,
  automation: Zap,
};

const criticalityColors: Record<string, string> = {
  critical: 'border-red-500 bg-red-50',
  high: 'border-orange-400 bg-orange-50',
  medium: 'border-yellow-400 bg-yellow-50',
  low: 'border-blue-400 bg-blue-50',
};

interface AssetNodeData {
  name: string;
  assetType: string;
  criticality: string;
  hasRisk: boolean;
}

export function AssetNode({ data }: NodeProps & { data: AssetNodeData }) {
  const Icon = typeIcons[data.assetType] ?? Package;
  const borderColor = data.hasRisk ? 'border-red-600 bg-red-100' : criticalityColors[data.criticality] ?? 'border-slate-300';

  return (
    <div className={`flex items-center gap-2 rounded-lg border-2 px-3 py-2 shadow-sm ${borderColor}`}>
      <Handle type="target" position={Position.Left} className="!bg-slate-400" />
      <Icon className="h-4 w-4 flex-shrink-0 text-slate-600" />
      <div className="min-w-0">
        <p className="truncate text-xs font-semibold text-slate-900">{data.name}</p>
        <p className="text-[10px] text-slate-500">{data.assetType}</p>
      </div>
      <Handle type="source" position={Position.Right} className="!bg-slate-400" />
    </div>
  );
}
