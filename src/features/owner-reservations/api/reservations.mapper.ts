import { resolveAssetUrl } from '@/shared/utils/asset-url';
import type { ReservationItem, ReservationState } from '@/features/owner-reservations/types/reservations.type';

function formatTanggalIndo(isoDate: string): string {
  if (!isoDate) return '-';
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return isoDate;
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

function formatRupiah(nominal: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(nominal);
}

function hitungSelisihHari(isoDate: string): number | null {
  if (!isoDate) return null;
  const target = new Date(isoDate);
  if (Number.isNaN(target.getTime())) return null;
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  target.setHours(0, 0, 0, 0);
  return Math.round((target.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
}

function mapStatus(rawStatus: unknown): ReservationState {
  const s = String(rawStatus ?? '').toLowerCase().trim();
  if (s === 'disetujui' || s === 'approved') return 'disetujui';
  if (s === 'ditolak' || s === 'rejected') return 'ditolak';
  return 'menunggu';
}

export function toReservationItem(raw: unknown, index = 0): ReservationItem {
  const item = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;

  const rawId = item.id ?? item.reservasi_id;
  const hasServerId = rawId !== undefined && rawId !== null && String(rawId).trim() !== '';
  const id = hasServerId ? String(rawId) : `temp-res-${index}`;

  const tenantName = String(item['nama penyewa'] ?? item.nama_penyewa ?? item.tenant_name ?? 'Calon Penghuni');
  const kamar = (item.kamar && typeof item.kamar === 'object' ? item.kamar : {}) as Record<string, unknown>;
  const kosName = typeof item.nama_kost === 'string' && item.nama_kost.trim() ? item.nama_kost.trim() : 'Kos';
  const kamarNama = typeof kamar.nama_kamar === 'string' && kamar.nama_kamar.trim() ? kamar.nama_kamar.trim() : null;
  const kamarTipe = typeof kamar.tipe_kamar === 'string' && kamar.tipe_kamar.trim() ? kamar.tipe_kamar.trim() : null;
  const roomName = kamarNama ?? kosName;
  const roomType = kamarNama ? [kamarTipe, kosName].filter(Boolean).join(' • ') : (kamarTipe ?? 'Menunggu penempatan kamar');
  const tanggalMasuk = String(item.tanggal_masuk ?? '');
  const tanggalKeluar = String(item.tanggal_keluar ?? '');
  const durasiBulan = Number(item.durasi_bulan ?? 1);
  const totalHarga = Number(item.total_harga ?? 0);
  const state = mapStatus(item.status);

  const alasanRaw = item.alasan_penolakan;
  const rejectionReason =
    typeof alasanRaw === 'string' && alasanRaw.trim() !== '' ? alasanRaw.trim() : undefined;

  const selisihHari = hitungSelisihHari(tanggalMasuk);
  const isUrgent = state === 'menunggu' && selisihHari !== null && selisihHari <= 4;

  let checkinSuffix = '';
  if (state === 'menunggu' && selisihHari !== null) {
    if (selisihHari < 0) checkinSuffix = 'Jadwal terlewat';
    else if (selisihHari === 0) checkinSuffix = 'Hari ini • URGENT';
    else checkinSuffix = `${selisihHari} Hari lagi${isUrgent ? ' • URGENT' : ''}`;
  } else if (state === 'disetujui') {
    checkinSuffix = 'Disetujui';
  } else if (state === 'ditolak') {
    checkinSuffix = 'Ditolak';
  }

  return {
    id,
    hasServerId,
    kostId: item.kost_id ? String(item.kost_id) : null,
    kamarId: item.kamar_id ? String(item.kamar_id) : null,
    kosName,
    tenantName,
    avatarUrl: typeof item.avatar_url === 'string' ? (resolveAssetUrl(item.avatar_url) ?? null) : null,
    profileTag: String(item.profile_tag ?? 'Calon Penghuni'),
    paymentBadge: state === 'disetujui' ? 'Disetujui' : state === 'ditolak' ? 'Ditolak' : 'Menunggu Konfirmasi',
    paymentVariant: state === 'disetujui' ? 'paid' : 'booking',
    submittedAt: item.created_at ? formatTanggalIndo(String(item.created_at)) : undefined,
    phone: item.no_hp ? String(item.no_hp) : undefined,
    roomName,
    roomType,
    durationLabel: `${durasiBulan} Bulan`,
    durationPeriod: `${formatTanggalIndo(tanggalMasuk)} – ${formatTanggalIndo(tanggalKeluar)}`,
    totalPriceLabel: formatRupiah(totalHarga),
    checkinSchedule: `${formatTanggalIndo(tanggalMasuk)}${checkinSuffix ? ` (${checkinSuffix})` : ''}`,
    isUrgent,
    note: item.catatan ? String(item.catatan) : undefined,
    rejectionReason,
    state,
  };
}

export function toReservationList(payload: unknown): ReservationItem[] {
  const root = (payload && typeof payload === 'object' ? payload : {}) as Record<string, unknown>;
  const list = Array.isArray(root.data) ? root.data : Array.isArray(payload) ? payload : [];
  return list.map((entry, idx) => toReservationItem(entry, idx));
}