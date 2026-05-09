import type { Person, AccessRecord } from '@/lib/types';
import { Badge } from '@/components/ui/Badge';
import { getInitials } from '@/lib/utils';

interface PeopleListProps {
  people: Person[];
  accessRecords: AccessRecord[];
}

const statusColors: Record<string, string> = {
  active: 'bg-green-100 text-green-800',
  former: 'bg-red-100 text-red-800',
  contractor: 'bg-amber-100 text-amber-800',
};

const statusLabels: Record<string, string> = {
  active: 'Đang làm',
  former: 'Đã nghỉ',
  contractor: 'Contractor',
};

export function PeopleList({ people, accessRecords }: PeopleListProps) {
  return (
    <div className="space-y-3">
      {people.map((person) => {
        const accessCount = accessRecords.filter((r) => r.person_id === person.id).length;

        return (
          <div
            key={person.id}
            className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300"
          >
            {/* Avatar */}
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold ${
                person.status === 'former'
                  ? 'bg-slate-200 text-slate-500'
                  : 'bg-blue-100 text-blue-700'
              }`}
            >
              {getInitials(person.name)}
            </div>

            {/* Info */}
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-slate-900">{person.name}</p>
              <p className="text-xs text-slate-500">{person.role}</p>
            </div>

            {/* Status + Count */}
            <div className="flex flex-col items-end gap-1">
              <Badge variant={person.status === 'former' ? 'critical' : person.status === 'contractor' ? 'medium' : 'default'}>
                {statusLabels[person.status]}
              </Badge>
              <span className="text-xs text-slate-500">{accessCount} quyền</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
