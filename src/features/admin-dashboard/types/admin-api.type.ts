import type { MediaApi } from '@/shared/types/media.type';

export interface AdminKosHarga {
  sewa_per_bulan?: number | null;
  sewa_per_bulan_setelah_diskon?: number | null;
  kapasitas_per_kamar?: number | null;
}

export interface AdminKosApi {
  id: string;
  nama_kost: string | null;
  jumlah_kamar: number | null;
  sisa_kamar?: number | null;
  status_kamar: string | null;
  harga: number | string | AdminKosHarga | null;
  alamat: string | null;
  deskripsi: string | null;
  status_verifikasi: string | null;
  catatan_admin: string | null;
  foto_kost: string | null;
  kategori: { nama_kategori: string | null } | null;
  fasilitas: { nama_fasilitas: string[] | string | null } | null;
  owner?: { nama: string | null } | null;
}

export interface AdminUserApi {
  id: string | number;
  name: string;
  email: string;
  phone_number: string | null;
  avatar: string | null;
  role: string | null;
  nama_kos?: string | null;
  created_at: string | null;
}

export interface AdminUserStatsApi {
  penghuni_kos?: number;
  owner_kos?: number;
  admin?: number;
  total_pengguna?: number;
  total_akun?: number;
}

export interface AdminDashboardSummaryApi {
  ringkasan_transaksi?: { total_transaksi_lunas?: number; total_nominal_lunas?: number; rata_rata_transaksi?: number; menunggu_pembayaran?: number };
  ringkasan_properti?: { total_kost?: number; menunggu_kurasi?: number; terverifikasi?: number; ditolak?: number; perlu_revisi?: number; total_kamar?: number; kamar_tersedia?: number };
  permintaan_kemitraan?: {
    total_pengajuan?: number;
    perlu_review_cepat?: number;
    status_breakdown?: Partial<Record<'pending' | 'revisi' | 'ditolak' | 'terverifikasi', number>>;
    total_kost?: number;
    keterangan?: string;
  };
  total_pengguna_aktif?: AdminUserStatsApi & {
    pertumbuhan_label?: string;
    akun_baru_bulan_ini?: number;
  };
  volume_transaksi?: {
    bulan_label?: string;
    total_volume?: number;
    total_volume_formatted?: string;
    fee_platform_persen?: number;
    fee_platform?: number;
    total_transaksi_aman?: number;
    total_volume_keseluruhan?: number;
    total_transaksi_keseluruhan?: number;
  };
}

export interface AdminKosDetailApi extends AdminKosApi {
  media?: MediaApi[] | null;
  kamars?: { id: string; nama_kamar: string | null; tipe_kamar: string | null; sisa_unit?: number | null; jumlah_unit?: number | null }[] | null;
}
