export interface KostApi {
  id: string;
  nama_kost: string | null;
  harga: number | string | null;
  alamat: string | null;
  status_verifikasi: string | null;
  foto_kost: string | null;
  kategori: { nama_kategori: string | null } | null;
  fasilitas: { nama_fasilitas: string[] | string | null } | null;
}

export interface UlasanApi {
  ulasan_id: string | number;
  nama_kost: string | null;
  nama_user: string | null;
  rating: number | string | null;
  komentar: string | null;
}

export interface KatalogItem {
  id: string;
  name: string;
  photo: string | null;
  category: string | null;
  verified: boolean;
  address: string;
  area: string | null;
  facilities: { icon: string; label: string }[];
  price: number;
}

export interface Ulasan {
  id: string;
  kosName: string | null;
  userName: string;
  rating: number;
  comment: string;
}

export interface PriceRange {
  value: string;
  label: string;
  min?: number;
  max?: number;
}

export interface KatalogFilters {
  lokasi: string;
  tipe: string;
  harga: string;
}

export interface KategoriSummary {
  name: string;
  count: number;
  minPrice: number;
}
