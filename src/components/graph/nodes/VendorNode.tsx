import { Handle, Position, type NodeProps } from '@xyflow/react';
import { Building2 } from 'lucide-react';

interface VendorNodeData {
  name: string;
  criticality: string;
}

export function VendorNode({ data }: NodeProps & { data: VendorNodeData }) {
  return (
    <div className="flex items-center gap-2 rounded-lg border-2 border-dotted border-purple-400 bg-purple-50 px-3 py-2 shadow-sm">
      <Handle type="target" position={Position.Left} className="!bg-purple-400" />
      <Building2 className="h-4 w-4 flex-shrink-0 text-purple-600" />
      <div className="min-w-0">
        <p className="truncate text-xs font-semibold text-slate-900">{data.name}</p>
        <p className="text-[10px] text-purple-600">Vendor</p>
      </div>
      <Handle type="source" position={Position.Right} className="!bg-purple-400" />
    </div>
  );
}
