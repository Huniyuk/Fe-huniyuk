export type KategoriKerusakan =
  | 'ac_pendingin'
  | 'kelistrikan_lampu'
  | 'pipa_kamar_mandi'
  | 'mebel_furnitur'
  | 'pintu_kunci'
  | 'dinding_plafon'
  | 'kebersihan_area'
  | 'lainnya';

export type StatusLaporan = 'draft' | 'menunggu' | 'dalam_proses' | 'selesai' | 'ditolak';

export type PrioritasLaporan = 'rendah' | 'sedang' | 'tinggi' | 'darurat';

export interface KategoriOption {
  value: KategoriKerusakan;
  label: string;
  hint: string;
  icon: string;
}

export interface LaporanFileApi {
  id: string | number;
  file_name: string;
  file_url: string | null;
  file_type: string | null;
  file_size: number | null;
}

export interface LaporanApi {
  id: string;
  nomor_tiket: string | null;
  kamar_nomor: string | null;
  kategori: KategoriKerusakan | KategoriKerusakan[];
  judul: string;
  deskripsi: string;
  status: StatusLaporan;
  prioritas: PrioritasLaporan | null;
  kontak_pelapor: string | null;
  kost?: { kost_id: string; nama_kost: string | null; alamat: string | null };
  pelapor?: { id: string | number; name: string | null; email: string | null; phone_number: string | null };
  teknisi?: {
    nama_teknisi: string | null;
    catatan_penanganan: string | null;
    jadwal_perbaikan: string | null;
    tanggal_selesai: string | null;
  };
  bukti_files?: LaporanFileApi[];
  bukti_count: number;
  created_at: string | null;
  updated_at: string | null;
}

export interface CreateLaporanPayload {
  kost_id: string;
  kamar_nomor?: string;
  kategori: KategoriKerusakan;
  judul: string;
  deskripsi: string;
  kontak_pelapor?: string;
  is_draft: boolean;
}

export interface KosOption {
  id: string;
  name: string;
  address: string | null;
}

export interface KosListApi {
  id: string;
  nama_kost: string | null;
  alamat: string | null;
}

export interface LaporanCounters {
  sedang_diproses: number;
  menunggu: number;
  selesai: number;
  draft: number;
  ditolak: number;
  total: number;
}

export interface LaporanListResult {
  items: LaporanApi[];
  counters: LaporanCounters;
}
