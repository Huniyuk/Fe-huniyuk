export interface AdminKosApi {
  id: string;
  nama_kost: string | null;
  jumlah_kamar: number | null;
  status_kamar: string | null;
  harga: number | string | null;
  alamat: string | null;
  deskripsi: string | null;
  status_verifikasi: string | null;
  catatan_admin: string | null;
  foto_kost: string | null;
  kategori: { nama_kategori: string | null } | null;
  fasilitas: { nama_fasilitas: string[] | string | null } | null;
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
