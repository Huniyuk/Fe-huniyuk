import { http } from '@/shared/config/axios';
import { getErrorStatus } from '@/shared/utils/error-handler';
import { toCheckout, toKuitansi, toRiwayat, toTagihanOrNull } from '@/features/tagihan/api/tagihan.mapper';
import type { CheckoutResult, KuitansiData, MetodePembayaran, RiwayatFilters, RiwayatResult, Tagihan } from '@/features/tagihan/types/tagihan.type';

const BASE = '/penghuni/tagihan';

export const tagihanApi = {
  async aktif(): Promise<Tagihan | null> {
    try {
      const { data } = await http.get<unknown>(`${BASE}/aktif`);
      return toTagihanOrNull(data);
    } catch (error) {
      if (getErrorStatus(error) === 404) return null;
      throw error;
    }
  },

  async riwayat(filters: RiwayatFilters): Promise<RiwayatResult> {
    const params = { search: filters.search || undefined, tahun: filters.tahun || undefined, status: filters.status, page: filters.page };
    const { data } = await http.get<unknown>(`${BASE}/riwayat`, { params });
    return toRiwayat(data);
  },

  async checkout(id: string, metode: MetodePembayaran): Promise<CheckoutResult> {
    const { data } = await http.post<unknown>(`${BASE}/${id}/checkout`, { metode_pembayaran: metode });
    return toCheckout(data);
  },

  async status(id: string): Promise<Tagihan | null> {
    const { data } = await http.get<unknown>(`${BASE}/${id}/status`);
    return toTagihanOrNull(data);
  },

  async toggleAutoDebit(id: string, active: boolean): Promise<void> {
    await http.patch(`${BASE}/${id}/auto-debit`, { auto_debit: active });
  },

  async kuitansi(id: string): Promise<KuitansiData> {
    const { data } = await http.get<unknown>(`${BASE}/${id}/kuitansi`);
    return toKuitansi(data);
  },
};
