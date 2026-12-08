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
    foto_file: v.foto_file ?? null,
    dokumen_sertifikat: v.dokumen_sertifikat ?? null,
    dokumen_pbb: v.dokumen_pbb ?? null,
    dokumen_ktp: v.dokumen_ktp ?? null,
  };
}

export const propertyApi = {
  async create(payload: AddKostPayload): Promise<AddKostResponse | null> {
    const { foto_file, dokumen_sertifikat, dokumen_pbb, dokumen_ktp, ...fields } = payload;
    const hasFiles = Boolean(foto_file || dokumen_sertifikat || dokumen_pbb || dokumen_ktp);
    if (!hasFiles) {
      const { data } = await http.post<ApiResponse<AddKostResponse | null>>('/owner/add-kost', fields);
      return data.data ?? null;
    }

    const fd = new FormData();
    Object.entries(fields).forEach(([k, val]) => {
      if (val !== undefined && val !== '') fd.append(k, String(val));
    });
    if (foto_file) fd.append('media[]', foto_file);
    if (dokumen_sertifikat) fd.append('dokumen_sertifikat', dokumen_sertifikat);
    if (dokumen_pbb) fd.append('dokumen_pbb', dokumen_pbb);
    if (dokumen_ktp) fd.append('dokumen_ktp', dokumen_ktp);

    const { data } = await http.post<ApiResponse<AddKostResponse | null>>('/owner/add-kost', fd, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return data.data ?? null;
  },
};
