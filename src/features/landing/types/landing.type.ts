export interface NavLink {
  label: string;
  href: string;
}

export interface HeroMetric {
  icon: string;
  /** Kelas latar kotak ikon. */
  tone: string;
  value: string;
  label: string;
}

export type Accent = 'brand' | 'green' | 'light' | 'sage';

export interface Advantage {
  title: string;
  description: string;
  icon: string;
  badge: string;
  accent: Accent;
}

export interface RentStep {
  title: string;
  description: string;
  icon: string;
  accent: Accent;
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  avatar: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export type ListingFilter = 'semua' | 'kampus' | 'eksklusif' | 'promo';

export interface KosListing {
  id: string;
  name: string;
  photo: string;
  category: string;
  rating: number;
  reviews: number;
  highlight: string;
  location: string;
  facilities: { icon: string; label: string }[];
  price: number;
  tags: Exclude<ListingFilter, 'semua'>[];
}

export interface KosCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
  /** Kelas latar kotak ikon. */
  tone: string;
  count: string;
  priceFrom: string;
  /** Warna aksen harga & tombol panah. */
  accent: 'brand' | 'green';
}
