'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { createAssetSchema } from '@/lib/schemas';
import { getDemoDb, getDemoOrgId } from '@/lib/data/demo-store';
import type { AssetType, Criticality } from '@/lib/types';

export async function createAssetAction(formData: FormData) {
  const orgId = await getDemoOrgId();
  const db = await getDemoDb();

  const raw = {
    organization_id: orgId,
    name: formData.get('name') as string,
    type: formData.get('type') as AssetType,
    criticality: formData.get('criticality') as Criticality,
    owner_person_id: formData.get('owner_person_id') as string,
    status: 'active',
    expiry_date: (formData.get('expiry_date') as string) || '',
    notes: (formData.get('notes') as string) || '',
  };

  const parsed = createAssetSchema.safeParse(raw);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    parsed.error.issues.forEach((issue) => {
      const field = issue.path[0] as string;
      fieldErrors[field] = issue.message;
    });
    return { error: fieldErrors };
  }

  await db.createAsset(parsed.data);
  revalidatePath('/assets');
  redirect('/assets');
}

export async function resetDemoAction() {
  const db = await getDemoDb();
  const { loadSeedData } = await import('@/lib/seed');
  await loadSeedData(db);
  revalidatePath('/');
  redirect('/dashboard');
}
