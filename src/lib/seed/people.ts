import type { Person } from '@/lib/types';
import { IDS } from './ids';

export const seedPeople: Person[] = [
  {
    id: IDS.PERSON_ANH,
    organization_id: IDS.ORG,
    name: 'Nguyễn Minh Anh',
    role: 'Founder/CEO',
    email: 'anh@lotusdesk.io',
    status: 'active',
  },
  {
    id: IDS.PERSON_BAO,
    organization_id: IDS.ORG,
    name: 'Trần Quốc Bảo',
    role: 'CTO',
    email: 'bao@lotusdesk.io',
    status: 'active',
  },
  {
    id: IDS.PERSON_CUC,
    organization_id: IDS.ORG,
    name: 'Lê Thị Cúc',
    role: 'Dev',
    email: 'cuc@lotusdesk.io',
    status: 'active',
  },
  {
    id: IDS.PERSON_DUNG,
    organization_id: IDS.ORG,
    name: 'Phạm Đức Dũng',
    role: 'Intern',
    email: 'dung@lotusdesk.io',
    status: 'active',
  },
  {
    id: IDS.PERSON_EM,
    organization_id: IDS.ORG,
    name: 'Hoàng Văn Em',
    role: 'Contractor',
    email: 'em@contractor.io',
    status: 'contractor',
  },
  {
    id: IDS.PERSON_PHUONG,
    organization_id: IDS.ORG,
    name: 'Vũ Thị Phương',
    role: 'Finance',
    email: 'phuong@lotusdesk.io',
    status: 'active',
  },
  {
    id: IDS.PERSON_KHANH,
    organization_id: IDS.ORG,
    name: 'Đỗ Quốc Khánh',
    role: 'Former Dev',
    email: 'khanh@gmail.com',
    status: 'former',
  },
];
