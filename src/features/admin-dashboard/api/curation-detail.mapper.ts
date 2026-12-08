import { mediaPhotos } from '@/shared/utils/media';
import { priceOf } from '@/features/admin-dashboard/api/curation.mapper';
import type { AdminKosDetailApi } from '@/features/admin-dashboard/types/admin-api.type';

export type CurationDetailStatus = 'menunggu' | 'terverifikasi' | 'revisi' | 'ditolak';

export interface KosDetailViewModel {
  id: string;
  name: string;
  type: string | null;
  rooms: number | null;
  price: number | null;
  address: string | null;
  city: string | null;
  owner: string | null;
  photos: string[];
  description: string | null;
  facilities: string[];
  roomTypes: { id: string; name: string; available: string | null }[];
  status: CurationDetailStatus;
  note: string | null;
  checklist: { label: string; ok: boolean }[];
}

const STATUS: Record<string, CurationDetailStatus> = { terverifikasi: 'terverifikasi', perlu_revisi: 'revisi', revisi: 'revisi', ditolak: 'ditolak' };

const clean = (v: string | null | undefined) => (v?.trim() ? v.trim() : null);

function toFacilities(raw: AdminKosDetailApi['fasilitas']): string[] {
  const v = raw?.nama_fasilitas;
  const list = Array.isArray(v) ? v : typeof v === 'string' ? v.split(',') : [];
  return list.map((f) => f.trim()).filter((f) => f && !/belum ada fasilitas/i.test(f));
}

export function toCurationDetail(k: AdminKosDetailApi): KosDetailViewModel {
  const address = clean(k.alamat);
  const photos = mediaPhotos(k.media, k.foto_kost);
  const facilities = toFacilities(k.fasilitas);
  const description = clean(k.deskripsi);
  const price = priceOf(k.harga);
  const parts = address?.split(',').map((p) => p.trim()).filter(Boolean) ?? [];

  return {
    id: String(k.id),
    name: clean(k.nama_kost) ?? 'Kos tanpa nama',
    type: clean(k.kategori?.nama_kategori),
    rooms: k.jumlah_kamar ?? null,
    price,
    address,
    city: parts.length ? parts.slice(-2).join(', ') : null,
    owner: clean(k.owner?.nama),
    photos,
    description,
    facilities,
    roomTypes: (k.kamars ?? []).map((r) => ({
      id: r.id,
      name: clean(r.nama_kamar) ?? clean(r.tipe_kamar) ?? 'Kamar',
      available: r.jumlah_unit != null ? `${r.sisa_unit ?? 0}/${r.jumlah_unit} unit tersedia` : null,
    })),
    status: STATUS[(k.status_verifikasi ?? '').toLowerCase()] ?? 'menunggu',
    note: clean(k.catatan_admin),
    checklist: [
      { label: photos.length ? `${photos.length} foto terunggah` : 'Foto kos belum diunggah', ok: photos.length > 0 },
      { label: 'Alamat lengkap', ok: Boolean(address) },
      { label: 'Deskripsi properti', ok: Boolean(description) },
      { label: facilities.length ? `${facilities.length} fasilitas terdata` : 'Fasilitas belum diisi', ok: facilities.length > 0 },
      { label: price ? 'Harga Sewa' : 'Harga sewa belum diisi', ok: Boolean(price) },
    ],
  };
}
