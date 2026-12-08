import { mediaPhotos } from '@/shared/utils/media';
import { resolveAssetUrl } from '@/shared/utils/asset-url';
import type { LaporanApi } from '@/features/laporan-kerusakan';
import type { ReservationApi } from '@/features/owner-checkin/types/checkin.type';
import type { KamarApi, Room, RoomDetail, RoomStatus, RoomTenant, RoomTicket } from '@/features/owner-rooms/types/room.type';

const OPEN_TICKET = new Set(['menunggu', 'dalam_proses']);

const clean = (v: string | null | undefined) => (v?.trim() ? v.trim() : null);

const normRoom = (v: string) => v.trim().toLowerCase().replace(/^(kamar|unit|no\.?|#)\s*/i, '');

const sameRoom = (a: string | null, b: string | null) => Boolean(a && b && normRoom(a) === normRoom(b));

function toStatus(raw: string | null, unitsLeft: number): RoomStatus {
  const s = (raw ?? '').toLowerCase();
  if (s === 'maintenance' || s === 'perbaikan') return 'maintenance';
  if (s === 'terisi' || unitsLeft <= 0) return 'terisi';
  return 'tersedia';
}

function toTicket(l: LaporanApi): RoomTicket {
  return {
    id: l.id,
    code: l.nomor_tiket ?? l.id.slice(-6).toUpperCase(),
    title: l.judul,
    complaint: l.deskripsi,
    status: l.status,
    priority: l.prioritas,
    reportedAt: l.created_at,
    reporter: l.pelapor?.name ?? null,
    technician: l.teknisi?.nama_teknisi ?? null,
    schedule: l.teknisi?.jadwal_perbaikan ?? null,
  };
}

export function ticketsFor(k: KamarApi, reports: LaporanApi[]): RoomTicket[] {
  return reports
    .filter((l) => OPEN_TICKET.has(l.status) && l.kost?.kost_id === k.kost_id && (sameRoom(l.kamar_nomor, k.nomor_kamar) || sameRoom(l.kamar_nomor, k.nama_kamar)))
    .map(toTicket);
}

function toTenants(k: KamarApi, reservations: ReservationApi[]): RoomTenant[] {
  return reservations
    .filter((r) => r.kamar_id === k.id && (r.status ?? '').toLowerCase() === 'disetujui')
    .map((r) => ({
      name: clean(r.nama_penyewa) ?? 'Penyewa',
      leaseStart: r.tanggal_masuk ?? null,
      leaseEnd: r.tanggal_keluar ?? null,
      months: r.durasi_bulan ?? null,
      paid: Boolean(r.sudah_lunas),
      paymentLabel: r.label_pembayaran ?? 'Belum Ditagih',
    }));
}

export function toRoom(k: KamarApi, reports: LaporanApi[] = [], reservations: ReservationApi[] = []): Room {
  const units = k.jumlah_unit ?? 1;
  const unitsLeft = k.sisa_unit ?? 0;
  const tenants = toTenants(k, reservations);
  return {
    id: k.id,
    kosId: k.kost_id,
    kosName: clean(k.kost?.nama_kost) ?? 'Kos',
    number: clean(k.nomor_kamar),
    name: clean(k.nama_kamar) ?? 'Kamar',
    type: clean(k.tipe_kamar),
    floor: clean(k.lantai),
    size: clean(k.ukuran_kamar),
    status: toStatus(k.status_kamar, unitsLeft),
    price: k.harga_setelah_diskon ?? k.harga?.sewa_per_bulan_setelah_diskon ?? k.harga_sewa_per_bulan ?? k.harga?.sewa_per_bulan ?? 0,
    units,
    unitsLeft,
    capacity: k.kapasitas_maks ?? k.harga?.kapasitas_maks ?? 1,
    facilities: (k.fasilitas ?? []).map((f) => f.nama_fasilitas).filter(Boolean),
    photo: resolveAssetUrl(k.foto_utama ?? null) ?? mediaPhotos(k.media)[0] ?? null,
    tickets: ticketsFor(k, reports),
    tenant: tenants[0] ?? null,
  };
}

export function toRoomDetail(k: KamarApi, reports: LaporanApi[], reservations: ReservationApi[]): RoomDetail {
  const room = toRoom(k, reports, reservations);
  return {
    ...room,
    address: clean(k.kost?.alamat),
    description: clean(k.deskripsi_kamar),
    photos: mediaPhotos(k.media, k.foto_utama),
    tenants: toTenants(k, reservations),
  };
}
