export interface AddKostPayload {
  nama_kost: string;
  jumlah_kamar: number;
  status_kamar: 'tersedia';
  sisa_kamar: number;
  alamat: string;
  harga: number;
  kapasitas_per_kamar: number;
  biaya_listrik_air?: number;
  deskripsi: string;
  nama_kategori: string;
  nama_fasilitas?: string;
  foto_kost?: string;
  foto_file?: File | null;
  dokumen_sertifikat?: File | null;
  dokumen_pbb?: File | null;
  dokumen_ktp?: File | null;
}

export interface AddKostResponse {
  id?: string;
  kost_id?: string;
  nama_kost?: string;
  status_verifikasi?: string;
}
