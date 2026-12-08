import { http } from '@/shared/config/axios';
import { getErrorStatus } from '@/shared/utils/error-handler';
import type { ApiResponse } from '@/shared/types/api-response.type';
import { toKosDetail, toPriceSimulation } from '@/features/kos-detail/api/kos-detail.mapper';
import type { KosDetail, KosDetailApi, PriceSimulation } from '@/features/kos-detail/types/kos-detail.type';

export interface RentPayload {
  checkIn: string;
  months: number;
  occupants: number;
  names: string[];
}

const toDmy = (iso: string) => {
  const [y, m, d] = iso.split('-');
  return `${d}/${m}/${y}`;
};

export const kosDetailApi = {
  async getById(id: string): Promise<KosDetail | null> {
    try {
      const { data } = await http.get<ApiResponse<KosDetailApi | null>>(`/view-kost-details/${encodeURIComponent(id)}`);
      return data.data ? toKosDetail(data.data) : null;
    } catch (error) {
      const status = getErrorStatus(error);
      if (status === 400 || status === 404) return null;
      throw error;
    }
  },

  async simulate(id: string, months: number, people: number): Promise<PriceSimulation | null> {
    const { data } = await http.get<ApiResponse<KosDetailApi | null>>(`/view-kost-details/${encodeURIComponent(id)}`, {
      params: { durasi_bulan: months, jumlah_orang: people },
    });
    return toPriceSimulation(data.data?.simulasi_harga, months, people);
  },

  async rent(id: string, p: RentPayload): Promise<void> {
    await http.post(`/tenant/rent/${encodeURIComponent(id)}`, {
      tanggal_masuk: toDmy(p.checkIn),
      durasi_bulan: p.months,
      jumlah_penghuni: p.occupants,
      nama_penghuni: p.names.map((n) => n.trim()).filter(Boolean),
    });
  },
};
