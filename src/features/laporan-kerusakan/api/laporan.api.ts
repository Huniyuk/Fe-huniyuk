import { http } from '@/shared/config/axios';
import type { ApiResponse } from '@/shared/types/api-response.type';
import { getErrorStatus } from '@/shared/utils/error-handler';
import type {
  CreateLaporanPayload,
  KosListApi,
  KosOption,
  LaporanApi,
  LaporanCounters,
  LaporanListResult,
} from '@/features/laporan-kerusakan/types/laporan.type';

const EMPTY_COUNTERS: LaporanCounters = { sedang_diproses: 0, menunggu: 0, selesai: 0, draft: 0, ditolak: 0, total: 0 };

export const laporanApi = {
  async list(): Promise<LaporanListResult> {
    const { data } = await http.get<{ data?: LaporanApi[] | null; counters?: Partial<LaporanCounters> }>('/tenant/damage-reports', {
      params: { per_page: 100 },
    });
    return { items: Array.isArray(data.data) ? data.data : [], counters: { ...EMPTY_COUNTERS, ...data.counters } };
  },

  async dashboardSummary(): Promise<LaporanListResult> {
    try {
      const { data } = await http.get<{ data?: LaporanApi[] | null; counters?: Partial<LaporanCounters> }>('/tenant/damage-reports/dashboard-summary');
      return { items: Array.isArray(data.data) ? data.data : [], counters: { ...EMPTY_COUNTERS, ...data.counters } };
    } catch (error) {
      if (getErrorStatus(error) === 403) return { items: [], counters: EMPTY_COUNTERS };
      throw error;
    }
  },

  async create(payload: CreateLaporanPayload, files: File[]): Promise<ApiResponse<LaporanApi>> {
    const form = new FormData();
    for (const [key, value] of Object.entries(payload)) {
      if (value === undefined || value === '') continue;
      form.append(key, typeof value === 'boolean' ? (value ? '1' : '0') : value);
    }
    for (const file of files) form.append('bukti_files[]', file);
    const { data } = await http.post<ApiResponse<LaporanApi>>('/tenant/damage-reports', form, { timeout: 120_000 });
    return data;
  },

  async kosOptions(): Promise<KosOption[]> {
    const { data } = await http.get<ApiResponse<KosListApi[] | null>>('/tenant/view-all');
    const list = Array.isArray(data.data) ? data.data : [];
    return list.map((k) => ({ id: String(k.id), name: k.nama_kost?.trim() || 'Kos Tanpa Nama', address: k.alamat?.trim() || null }));
  },
};