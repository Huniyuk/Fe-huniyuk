import type { MediaApi } from '@/shared/types/media.type';

export type RoomStatus = 'tersedia' | 'terisi' | 'maintenance';

export type RoomStatusFilter = 'semua' | 'tersedia' | 'terisi' | 'maintenance' | 'tiket';

export type RoomSort = 'nomor-asc' | 'nomor-desc' | 'harga-asc' | 'harga-desc';

export interface RoomTicket {
  id: string;
  code: string;
  title: string;
  complaint: string;
  status: string;
  priority: string | null;
  reportedAt: string | null;
  reporter: string | null;
  technician: string | null;
  schedule: string | null;
}

export interface RoomTenant {
  name: string;
  leaseStart: string | null;
  leaseEnd: string | null;
  months: number | null;
  paid: boolean;
  paymentLabel: string;
}

export interface Room {
  id: string;
  kosId: string;
  kosName: string;
  number: string | null;
  name: string;
  type: string | null;
  floor: string | null;
  size: string | null;
  status: RoomStatus;
  price: number;
  units: number;
  unitsLeft: number;
  capacity: number;
  facilities: string[];
  photo: string | null;
  tickets: RoomTicket[];
  tenant: RoomTenant | null;
}

export interface RoomDetail extends Room {
  address: string | null;
  description: string | null;
  photos: string[];
  tenants: RoomTenant[];
}

export interface KamarApi {
  id: string;
  kost_id: string;
  nama_kamar: string | null;
  nomor_kamar: string | null;
  tipe_kamar: string | null;
  lantai: string | null;
  ukuran_kamar: string | null;
  harga_sewa_per_bulan?: number | null;
  harga_setelah_diskon?: number | null;
  harga?: { sewa_per_bulan?: number | null; sewa_per_bulan_setelah_diskon?: number | null; kapasitas_maks?: number | null } | null;
  kapasitas_maks?: number | null;
  jumlah_unit?: number | null;
  sisa_unit?: number | null;
  status_kamar: string | null;
  deskripsi_kamar?: string | null;
  foto_utama?: string | null;
  media?: MediaApi[] | null;
  fasilitas?: { id: string; nama_fasilitas: string }[] | null;
  kost?: { id: string; nama_kost: string | null; alamat: string | null } | null;
}

export interface OwnerKosOption {
  id: string;
  name: string;
}

export interface NewRoomPayload {
  kostId: string;
  nama_kamar: string;
  nomor_kamar?: string;
  tipe_kamar?: string;
  lantai?: string;
  ukuran_kamar?: string;
  harga_sewa_per_bulan: number;
  kapasitas_maks: number;
  jumlah_unit: number;
  status_kamar: RoomStatus;
  fasilitas: string[];
  deskripsi_kamar?: string;
}
