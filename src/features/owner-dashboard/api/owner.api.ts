import { http } from '@/shared/config/axios';
import { toTagihan, type Tagihan } from '@/features/tagihan';
import type { LaporanApi } from '@/features/laporan-kerusakan';

export type OwnerLaporanStatus = 'dalam_proses' | 'selesai' | 'ditolak';

interface Paginated<T> {
  data?: T[] | null;
  meta?: { total?: number };
}

export const ownerApi = {
  async laporan(): Promise<{ items: LaporanApi[]; total: number }> {
    const { data } = await http.get<Paginated<LaporanApi>>('/owner/laporan', { params: { per_page: 50 } });
    const items = (Array.isArray(data.data) ? data.data : []).filter((l) => l.status !== 'draft');
    return { items, total: data.meta?.total ?? items.length };
  },

  async updateLaporanStatus(id: string, status: OwnerLaporanStatus): Promise<void> {
    await http.patch(`/owner/laporan/${id}/status`, { status });
  },

  async tagihan(): Promise<Tagihan[]> {
    const { data } = await http.get<Paginated<Record<string, unknown>>>('/owner/tagihan', { params: { per_page: 100 } });
    return (Array.isArray(data.data) ? data.data : []).map(toTagihan);
  },
};
