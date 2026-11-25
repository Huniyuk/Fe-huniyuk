import { http } from '@/shared/config/axios';
import type { ApiResponse } from '@/shared/types/api-response.type';
import type { PropertyFormValues } from '@/features/owner-property/schemas/property.schema';
import type { AddKostPayload, AddKostResponse } from '@/features/owner-property/types/property.type';

export function toAddKostPayload(v: PropertyFormValues): AddKostPayload {
  const rooms = Number(v.jumlah_kamar);
  const deskripsi = v.koordinat ? `${v.deskripsi}\n\nTitik lokasi: ${v.koordinat}` : v.deskripsi;
  return {
    nama_kost: v.nama_kost,
    jumlah_kamar: rooms,
    sisa_kamar: rooms,
    status_kamar: 'tersedia',
    alamat: `${v.alamat}, ${v.kota}, ${v.provinsi} ${v.kode_pos}`,
    harga: Number(v.harga),
    kapasitas_per_kamar: Number(v.kapasitas_per_kamar),
    biaya_listrik_air: v.biaya_listrik_air ? Number(v.biaya_listrik_air) : undefined,
    deskripsi,
    nama_kategori: v.tipe,
    nama_fasilitas: v.nama_fasilitas || undefined,
    foto_kost: v.foto_kost || undefined,
  };
}

export const propertyApi = {
  async create(payload: AddKostPayload): Promise<AddKostResponse | null> {
    const { data } = await http.post<ApiResponse<AddKostResponse | null>>('/owner/add-kost', payload);
    return data.data ?? null;
  },
};
