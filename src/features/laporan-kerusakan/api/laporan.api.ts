import { http } from '@/shared/config/axios';
import type { ApiResponse } from '@/shared/types/api-response.type';
import type { CreateLaporanPayload, KosListApi, KosOption, LaporanApi } from '@/features/laporan-kerusakan/types/laporan.type';

export const laporanApi = {
  async create(payload: CreateLaporanPayload, files: File[]): Promise<ApiResponse<LaporanApi>> {
    const form = new FormData();
    for (const [key, value] of Object.entries(payload)) {
      if (value === undefined || value === '') continue;
      form.append(key, typeof value === 'boolean' ? (value ? '1' : '0') : value);
    }
    for (const file of files) form.append('bukti_files[]', file);
    const { data } = await http.post<ApiResponse<LaporanApi>>('/penghuni/laporan', form, { timeout: 120_000 });
    return data;
  },

  async kosOptions(): Promise<KosOption[]> {
    const { data } = await http.get<ApiResponse<KosListApi[] | null>>('/penghuni/lihat_semua');
    const list = Array.isArray(data.data) ? data.data : [];
    return list.map((k) => ({ id: String(k.id), name: k.nama_kost?.trim() || 'Kos Tanpa Nama', address: k.alamat?.trim() || null }));
  },
};
