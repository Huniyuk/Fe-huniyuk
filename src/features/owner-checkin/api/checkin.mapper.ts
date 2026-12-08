import { daysUntil, formatDateLong } from '@/shared/utils/date';
import { formatRupiah } from '@/shared/utils/format-currency';
import type { MovementRequest, ReservationApi } from '@/features/owner-checkin/types/checkin.type';

const CHECKOUT_WINDOW_DAYS = 30;

function relative(days: number | null): string {
  if (days === null) return '';
  if (days === 0) return 'Hari ini';
  if (days === 1) return 'Besok';
  if (days > 1) return `${days} hari lagi`;
  return `${Math.abs(days)} hari lalu`;
}

function residents(raw: ReservationApi['nama_penghuni']): string | null {
  const list = Array.isArray(raw) ? raw : typeof raw === 'string' ? [raw] : [];
  const names = list.map((n) => n.trim()).filter(Boolean);
  return names.length ? `Penghuni: ${names.join(', ')}` : null;
}

function base(r: ReservationApi) {
  const room = r.kamar?.nomor_kamar?.trim() || r.kamar?.nama_kamar?.trim() || null;
  const months = r.durasi_bulan ?? 1;
  return {
    reservationId: String(r.id),
    kostId: r.kost_id ?? null,
    kamarId: r.kamar_id ?? null,
    kosName: r.nama_kost?.trim() || 'Kos',
    tenant: r.nama_penyewa?.trim() || 'Penyewa',
    room,
    roomType: r.kamar?.tipe_kamar?.trim() || null,
    contract: `Sewa ${months} bulan (${formatDateLong(r.tanggal_masuk)} – ${formatDateLong(r.tanggal_keluar)})`,
    checks: [
      { label: 'Status Pembayaran', value: r.label_pembayaran ?? 'Belum Ditagih', ok: Boolean(r.sudah_lunas) },
      { label: 'Total Sewa', value: formatRupiah(r.total_harga ?? 0), ok: true },
      { label: 'Jumlah Penghuni', value: `${r.jumlah_penghuni ?? 1} orang`, ok: true },
    ],
  };
}

export function toMovements(list: ReservationApi[]): MovementRequest[] {
  const out: MovementRequest[] = [];
  for (const r of list) {
    const status = (r.status ?? '').toLowerCase();
    const b = base(r);
    const inDays = daysUntil(r.tanggal_masuk);
    const outDays = daysUntil(r.tanggal_keluar);
    const note = status === 'ditolak' ? (r.alasan_penolakan?.trim() ? `Alasan: ${r.alasan_penolakan.trim()}` : null) : residents(r.nama_penghuni);

    out.push({
      ...b,
      id: `in-${b.reservationId}`,
      kind: 'checkin',
      state: status === 'disetujui' ? 'disetujui' : status === 'ditolak' ? 'ditolak' : 'menunggu',
      schedule: `Check-in ${formatDateLong(r.tanggal_masuk)}${inDays !== null ? ` • ${relative(inDays)}` : ''}`,
      note,
    });

    if (status === 'disetujui' && outDays !== null && outDays <= CHECKOUT_WINDOW_DAYS) {
      out.push({
        ...b,
        id: `out-${b.reservationId}`,
        kind: 'checkout',
        state: outDays >= 0 ? 'terjadwal' : 'disetujui',
        schedule: `Check-out ${formatDateLong(r.tanggal_keluar)} • ${relative(outDays)}`,
        note: null,
      });
    }
  }
  return out;
}
