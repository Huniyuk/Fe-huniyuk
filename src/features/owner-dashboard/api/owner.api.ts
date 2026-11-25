import { http } from '@/shared/config/axios';
import { toTagihan, type Tagihan } from '@/features/tagihan';
import type { LaporanApi } from '@/features/laporan-kerusakan';

export type OwnerLaporanStatus = 'dalam_proses' | 'selesai' | 'ditolak';

export interface UpdateLaporanPayload {
  status: OwnerLaporanStatus;
  catatan_penanganan?: string;
  nama_teknisi?: string;
  jadwal_perbaikan?: string;
  prioritas?: 'rendah' | 'sedang' | 'tinggi' | 'darurat';
}

interface Paginated<T> {
  data?: T[] | null;
  meta?: { total?: number };
}

export const ownerApi = {
  async laporan(): Promise<{ items: LaporanApi[]; total: number }> {
    const { data } = await http.get<Paginated<LaporanApi>>('/owner/damage-reports', { params: { per_page: 100 } });
    const items = (Array.isArray(data.data) ? data.data : []).filter((l) => l.status !== 'draft');
    return { items, total: data.meta?.total ?? items.length };
  },

  async updateLaporanStatus(id: string, payload: UpdateLaporanPayload): Promise<void> {
    const body = Object.fromEntries(Object.entries(payload).filter(([, v]) => v !== undefined && v !== ''));
    await http.patch(`/owner/damage-reports/${id}/status`, body);
  },

  async tagihan(): Promise<Tagihan[]> {
    const { data } = await http.get<Paginated<Record<string, unknown>>>('/owner/invoices', { params: { per_page: 100 } });
    return (Array.isArray(data.data) ? data.data : []).map(toTagihan);
  },
};
