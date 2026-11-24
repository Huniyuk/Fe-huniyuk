import { http } from '@/shared/config/axios';
import { resolveAssetUrl } from '@/shared/utils/asset-url';
import { getErrorStatus } from '@/shared/utils/error-handler';
import { toCheckout, toFileUrl, toRiwayat, toTagihanOrNull } from '@/features/tagihan/api/tagihan.mapper';
import type { CheckoutResult, MetodePembayaran, RiwayatFilters, RiwayatResult, Tagihan } from '@/features/tagihan/types/tagihan.type';

const BASE = '/penghuni/tagihan';

function saveBlob(blob: Blob, fileName: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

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
    const params = Object.fromEntries(Object.entries(filters).filter(([, v]) => v !== '' && v !== undefined));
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

  async downloadKuitansi(id: string, fileName: string): Promise<void> {
    const res = await http.get<Blob>(`${BASE}/${id}/kuitansi`, { responseType: 'blob' });
    const type = String(res.headers['content-type'] ?? '');
    if (type.includes('application/json')) {
      const url = resolveAssetUrl(toFileUrl(JSON.parse(await res.data.text()) as unknown));
      if (!url) throw new Error('Server tidak mengirim file kuitansi.');
      window.open(url, '_blank', 'noopener');
      return;
    }
    saveBlob(res.data, fileName);
  },
};
