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
