import { resolveAssetUrl } from '@/shared/utils/asset-url';
import { facilityIcon } from '@/shared/utils/facility-icon';
import type { KatalogItem, KostApi, PriceRange, Ulasan, UlasanApi } from '@/features/katalog/types/katalog.type';

export const PRICE_RANGES: PriceRange[] = [
  { value: '', label: 'Semua Budget' },
  { value: 'lt1', label: '< Rp 1 juta', max: 999_999 },
  { value: '1-2', label: 'Rp 1 – 2 juta', min: 1_000_000, max: 2_000_000 },
  { value: '2-3', label: 'Rp 2 – 3 juta', min: 2_000_000, max: 3_000_000 },
  { value: 'gt3', label: '> Rp 3 juta', min: 3_000_001 },
];

const VERIFIED = new Set(['terverifikasi', 'verified', 'approved', 'disetujui']);

export function areaOf(address: string | null): string | null {
  if (!address) return null;
  const parts = address.split(',').map((p) => p.trim()).filter(Boolean);
  return parts.length >= 2 ? parts[parts.length - 2] : (parts[0] ?? null);
}

function firstPhoto(raw: string | null): string | null {
  const value = raw?.trim();
  if (!value) return null;
  let path = value;
  if (value.startsWith('[')) {
    try {
      const parsed: unknown = JSON.parse(value);
      if (Array.isArray(parsed) && typeof parsed[0] === 'string') path = parsed[0];
    } catch {
      path = value;
    }
  }
  return resolveAssetUrl(path) ?? null;
}

export function toKatalogItem(raw: KostApi): KatalogItem {
  const names = Array.isArray(raw.fasilitas?.nama_fasilitas) ? raw.fasilitas.nama_fasilitas : [];
  const address = raw.alamat?.trim() || 'Alamat belum diisi';
  const rawHarga = raw.harga as unknown;
  const priceObj = rawHarga && typeof rawHarga === 'object' ? (rawHarga as { sewa_per_bulan_setelah_diskon?: number; sewa_per_bulan?: number }) : null;
  const price = priceObj
    ? (Number(priceObj.sewa_per_bulan_setelah_diskon) || Number(priceObj.sewa_per_bulan) || 0)
    : (Number(raw.harga) || 0);
  return {
    id: String(raw.id),
    name: raw.nama_kost?.trim() || 'Kos Tanpa Nama',
    photo: firstPhoto(raw.foto_kost),
    category: raw.kategori?.nama_kategori?.trim() || null,
    verified: VERIFIED.has((raw.status_verifikasi ?? '').toLowerCase()),
    address,
    area: areaOf(raw.alamat),
    facilities: names.map((label) => ({ label, icon: facilityIcon(label) })),
    price,
  };
}

export function toUlasan(raw: UlasanApi): Ulasan {
  return {
    id: String(raw.ulasan_id),
    kosName: raw.nama_kost?.trim() || null,
    userName: raw.nama_user?.trim() || 'Penghuni HuniYuk',
    rating: Math.max(0, Math.min(5, Number(raw.rating) || 0)),
    comment: raw.komentar?.trim() ?? '',
  };
}
