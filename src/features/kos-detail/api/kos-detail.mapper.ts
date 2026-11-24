import { resolveAssetUrl } from '@/shared/utils/asset-url';
import { facilityIcon } from '@/shared/utils/facility-icon';
import type { IconItem, KosChip, KosDetail, KosDetailApi, KosPhoto, RoomSpec } from '@/features/kos-detail/types/kos-detail.type';

const DEFAULT_MAX_OCCUPANTS = 2;
const VERIFIED_STATUSES = new Set(['verified', 'terverifikasi', 'approved', 'disetujui', 'diterima', 'aktif']);
const FULL_ROOM_PATTERN = /penuh|full|habis|tidak tersedia/i;

const clean = (value: string | null | undefined) => value?.trim() || null;
const capitalize = (value: string) => value.charAt(0).toUpperCase() + value.slice(1);

function toPhotos(raw: string | null, name: string): KosPhoto[] {
  const value = clean(raw);
  if (!value) return [];
  let paths: string[] = [value];
  if (value.startsWith('[')) {
    try {
      const parsed: unknown = JSON.parse(value);
      if (Array.isArray(parsed)) paths = parsed.filter((p): p is string => typeof p === 'string');
    } catch {
      paths = [value];
    }
  } else if (value.includes(',') && !value.startsWith('data:')) {
    paths = value.split(',');
  }
  return paths
    .map((p) => resolveAssetUrl(p.trim()))
    .filter((src): src is string => Boolean(src))
    .map((src, i) => ({ src, alt: `Foto ${i + 1} ${name}` }));
}

function toFacilities(raw: KosDetailApi['fasilitas']): IconItem[] {
  const names = Array.isArray(raw?.nama_fasilitas) ? raw.nama_fasilitas : [];
  return names
    .map((n) => n.trim())
    .filter(Boolean)
    .map((title) => ({
      title,
      icon: facilityIcon(title),
    }));
}

export function toKosDetail(raw: KosDetailApi): KosDetail {
  const name = clean(raw.nama_kost) ?? 'Kos Tanpa Nama';
  const address = clean(raw.alamat) ?? 'Alamat belum diisi';
  const category = clean(raw.kategori?.nama_kategori);
  const roomStatus = clean(raw.status_kamar);
  const monthly = Number(raw.harga) || 0;

  const chips: KosChip[] = [];
  if (category) chips.push({ icon: 'material-symbols:groups-outline', label: capitalize(category), tone: 'brand' });
  if (roomStatus) {
    const full = FULL_ROOM_PATTERN.test(roomStatus);
    chips.push({
      icon: full ? 'material-symbols:block' : 'material-symbols:door-open-outline',
      label: `Kamar ${capitalize(roomStatus)}`,
      tone: full ? 'danger' : 'neutral',
    });
  }

  const specs: RoomSpec[] = [];
  if (category) specs.push({ icon: 'material-symbols:category-outline', label: 'Kategori', value: capitalize(category) });
  if (raw.jumlah_kamar !== null && raw.jumlah_kamar !== undefined) {
    specs.push({ icon: 'material-symbols:meeting-room-outline', label: 'Jumlah Kamar', value: `${raw.jumlah_kamar} Kamar` });
  }
  if (roomStatus) specs.push({ icon: 'material-symbols:event-available-outline', label: 'Status Kamar', value: capitalize(roomStatus) });

  return {
    id: raw.id,
    name,
    address,
    description: clean(raw.deskripsi),
    photos: toPhotos(raw.foto_kost, name),
    chips,
    verified: VERIFIED_STATUSES.has(clean(raw.status_verifikasi)?.toLowerCase() ?? ''),
    specs,
    facilities: toFacilities(raw.fasilitas),
    rules: [],
    location: { mapQuery: clean(raw.alamat) ?? name },
    pricing: { monthly, deposit: 0, maxOccupants: DEFAULT_MAX_OCCUPANTS },
  };
}
