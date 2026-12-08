export type MovementKind = 'checkin' | 'checkout';

export type MovementState = 'menunggu' | 'terjadwal' | 'disetujui' | 'ditolak';

export type MovementTab = 'semua' | MovementKind | 'riwayat';

export interface MovementCheck {
  label: string;
  value: string;
  ok: boolean;
}

export interface MovementRequest {
  id: string;
  reservationId: string;
  kostId: string | null;
  kamarId: string | null;
  kind: MovementKind;
  state: MovementState;
  schedule: string;
  kosName: string;
  tenant: string;
  room: string | null;
  roomType: string | null;
  contract: string;
  checks: MovementCheck[];
  note: string | null;
}

export interface ReservationApi {
  id: string | number;
  kost_id?: string | null;
  kamar_id?: string | null;
  nama_penyewa?: string | null;
  nama_kost?: string | null;
  tanggal_masuk?: string | null;
  tanggal_keluar?: string | null;
  durasi_bulan?: number | null;
  jumlah_penghuni?: number | null;
  nama_penghuni?: string[] | string | null;
  total_harga?: number | null;
  alasan_penolakan?: string | null;
  status?: string | null;
  sudah_lunas?: boolean | null;
  label_pembayaran?: string | null;
  kamar?: { nama_kamar?: string | null; nomor_kamar?: string | null; tipe_kamar?: string | null } | null;
}
