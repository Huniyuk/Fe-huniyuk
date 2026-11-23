export interface KosDetailApi {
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

export interface KosPhoto {
  src: string;
  alt: string;
  caption?: string;
}

export type ChipTone = 'brand' | 'neutral' | 'danger';

export interface KosChip {
  icon: string;
  label: string;
  tone: ChipTone;
}

export interface KosOwner {
  name: string;
  badge: string;
  since: string;
  responseTime: string;
  satisfaction: string;
  avatar: string;
  whatsapp: string;
  online: boolean;
}

export interface IconItem {
  icon: string;
  title: string;
  description?: string;
}

export interface RoomSpec {
  icon: string;
  label: string;
  value: string;
}

export type RuleTone = 'mint' | 'amber' | 'red' | 'indigo';

export interface HouseRule extends IconItem {
  description: string;
  tone: RuleTone;
}

export interface KosDetail {
  id: string;
  name: string;
  address: string;
  description: string | null;
  photos: KosPhoto[];
  chips: KosChip[];
  verified: boolean;
  specs: RoomSpec[];
  facilities: IconItem[];
  owner?: KosOwner;
  rules: HouseRule[];
  location: {
    mapQuery: string;
  };
  pricing: {
    monthly: number;
    deposit: number;
    maxOccupants: number;
    original?: number;
    promoLabel?: string;
  };
}

export interface RentDuration {
  months: number;
  label: string;
  discount: number;
}
