export interface KosPhoto {
  src: string;
  alt: string;
  /** Label kecil di pojok foto (mis. "Kamar Mandi Dalam"). */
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
  /** Nomor WhatsApp format internasional tanpa "+", mis. 6281234567890. */
  whatsapp: string;
  online: boolean;
}

export interface IconItem {
  icon: string;
  title: string;
  description: string;
}

export interface RoomSpec {
  icon: string;
  label: string;
  value: string;
}

export type RuleTone = 'mint' | 'amber' | 'red' | 'indigo';

export interface HouseRule extends IconItem {
  tone: RuleTone;
}

export interface NearbyPlace {
  label: string;
  value: string;
}

export interface KosDetail {
  id: string;
  name: string;
  roomName: string;
  breadcrumb: string[];
  photos: KosPhoto[];
  totalPhotos: number;
  chips: KosChip[];
  address: string;
  rating: number;
  reviews: number;
  verifiedLabel: string;
  owner: KosOwner;
  specs: RoomSpec[];
  facilities: IconItem[];
  rules: HouseRule[];
  location: {
    area: string;
    /** Kueri peta (alamat lengkap). */
    mapQuery: string;
    highlight: string;
    nearby: NearbyPlace[];
  };
  pricing: {
    monthly: number;
    original: number;
    deposit: number;
    promoLabel: string;
    maxOccupants: number;
  };
}

export interface RentDuration {
  months: number;
  label: string;
  /** 0.05 = diskon 5%. */
  discount: number;
}
