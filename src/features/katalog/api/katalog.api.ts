import { http } from '@/shared/config/axios';
import type { ApiResponse } from '@/shared/types/api-response.type';
import { PRICE_RANGES, toKatalogItem, toUlasan } from '@/features/katalog/api/katalog.mapper';
import type { KatalogFilters, KatalogItem, KostApi, Ulasan, UlasanApi } from '@/features/katalog/types/katalog.type';

const list = <T,>(body: ApiResponse<T[] | null>): T[] => (Array.isArray(body.data) ? body.data : []);

function matchesLocation(item: KatalogItem, lokasi: string) {
  const q = lokasi.trim().toLowerCase();
  return !q || `${item.address} ${item.name}`.toLowerCase().includes(q);
}

export const katalogApi = {
  async list(filters: KatalogFilters): Promise<KatalogItem[]> {
    const range = PRICE_RANGES.find((r) => r.value === filters.harga);
    const params = { nama_kategori: filters.tipe || undefined, harga_min: range?.min, harga_max: range?.max };
    const filtered = Object.values(params).some((v) => v !== undefined);
    const { data } = filtered
      ? await http.get<ApiResponse<KostApi[] | null>>('/search/filter', { params })
      : await http.get<ApiResponse<KostApi[] | null>>('/lihat_semua');
    return list(data)
      .map(toKatalogItem)
      .filter((item) => matchesLocation(item, filters.lokasi));
  },

  async ulasan(): Promise<Ulasan[]> {
    const { data } = await http.get<ApiResponse<UlasanApi[] | null>>('/lihat_semua_ulasan');
    return list(data).map(toUlasan);
  },
};
