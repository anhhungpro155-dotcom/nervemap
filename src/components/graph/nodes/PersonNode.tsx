import { Handle, Position, type NodeProps } from '@xyflow/react';
import { getInitials } from '@/lib/utils';

interface PersonNodeData {
  name: string;
  role: string;
  status: string;
}

export function PersonNode({ data }: NodeProps & { data: PersonNodeData }) {
  const isFormer = data.status === 'former';

  return (
    <div
      className={`flex items-center gap-2 rounded-full border-2 px-3 py-1.5 shadow-sm ${
        isFormer
          ? 'border-dashed border-red-400 bg-red-50'
          : 'border-blue-300 bg-blue-50'
      }`}
    >
      <Handle type="target" position={Position.Left} className="!bg-blue-400" />
      <div
        className={`flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold ${
          isFormer ? 'bg-red-200 text-red-700' : 'bg-blue-200 text-blue-700'
        }`}
      >
        {getInitials(data.name)}
      </div>
      <div className="min-w-0">
        <p className="truncate text-xs font-semibold text-slate-900">{data.name}</p>
        <p className="text-[10px] text-slate-500">{data.role}</p>
      </div>
      <Handle type="source" position={Position.Right} className="!bg-blue-400" />
    </div>
  );
}
