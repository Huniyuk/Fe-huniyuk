import { resolveAssetUrl } from '@/shared/utils/asset-url';
import { facilityIcon } from '@/shared/utils/facility-icon';
import { mediaPhotos } from '@/shared/utils/media';
import type { IconItem, KosChip, KosDetail, KosDetailApi, KosPhoto, PriceSimulation, RoomSpec, SimulasiHargaApi } from '@/features/kos-detail/types/kos-detail.type';

const DEFAULT_MAX_OCCUPANTS = 1;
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

function toPrice(raw: KosDetailApi): Omit<KosDetail['pricing'], 'deposit'> {
  const h = raw.harga;
  const obj = h && typeof h === 'object' ? h : null;
  let base = (obj ? Number(obj.sewa_per_bulan) : Number(h)) || 0;
  if (base <= 0) {
    const kamars = (raw as KosDetailApi & { kamars?: { harga_sewa_per_bulan?: number | string | null; harga?: number | string | null }[] }).kamars;
    const roomPrices = (kamars ?? []).map((r) => Number(r.harga_sewa_per_bulan ?? r.harga) || 0).filter((p) => p > 0);
    if (roomPrices.length) base = Math.min(...roomPrices);
  }
  const rawDiscounted = obj ? Number(obj.sewa_per_bulan_setelah_diskon) : Number(raw.harga_setelah_diskon);
  const monthly = Number.isFinite(rawDiscounted) && rawDiscounted > 0 ? rawDiscounted : base;
  const capacity = Number(obj?.kapasitas_per_kamar ?? raw.kapasitas_per_kamar ?? 0) || DEFAULT_MAX_OCCUPANTS;
  const promo = monthly > 0 && base > monthly;
  return {
    monthly,
    maxOccupants: Math.min(Math.max(capacity, 1), 10),
    original: promo ? base : undefined,
    promoLabel: promo && obj?.diskon_persen ? `Diskon ${obj.diskon_persen}%` : promo ? 'Promo' : undefined,
  };
}

function toAllPhotos(raw: KosDetailApi, name: string): KosPhoto[] {
  const fromMedia = mediaPhotos(raw.media).map((src, i) => ({ src, alt: `Foto ${i + 1} ${name}` }));
  const legacy = toPhotos(raw.foto_kost, name).filter((p) => !fromMedia.some((m) => m.src === p.src));
  return [...fromMedia, ...legacy];
}

export function toPriceSimulation(raw: SimulasiHargaApi | null | undefined, months: number, people: number): PriceSimulation | null {
  const total = Number(raw?.total_tagihan);
  if (!raw || raw.total_tagihan == null || !Number.isFinite(total)) return null;
  const r = raw.rincian ?? {};
  return {
    months: Number(raw.durasi_bulan) || months,
    people: Number(raw.jumlah_orang) || people,
    rent: Number(r.subtotal_sewa) || 0,
    utilities: Number(r.subtotal_listrik_air) || 0,
    cleaning: Number(r.subtotal_kebersihan) || 0,
    discount: Number(r.total_diskon) || 0,
    total,
  };
}

export function toKosDetail(raw: KosDetailApi): KosDetail {
  const name = clean(raw.nama_kost) ?? 'Kos Tanpa Nama';
  const address = clean(raw.alamat) ?? 'Alamat belum diisi';
  const category = clean(raw.kategori?.nama_kategori);
  const roomStatus = clean(raw.status_kamar);
  const price = toPrice(raw);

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
    photos: toAllPhotos(raw, name),
    chips,
    verified: VERIFIED_STATUSES.has(clean(raw.status_verifikasi)?.toLowerCase() ?? ''),
    specs,
    facilities: toFacilities(raw.fasilitas),
    rules: [],
    location: { mapQuery: clean(raw.alamat) ?? name },
    pricing: { ...price, deposit: 0 },
  };
}
