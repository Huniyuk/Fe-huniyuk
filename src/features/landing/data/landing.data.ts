// Konten statis Landing page (dari desain Figma). Ikon: nama Iconify.
import type { Advantage, HeroMetric, KosCategory, NavLink, RentStep } from '@/features/landing/types/landing.type';

export const navLinks: NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'Cari Kos', href: '/#rekomendasi' },
  { label: 'Tentang Kami', href: '/tentang' },
  { label: 'Kontak', href: '/kontak' },
  { label: 'Bantuan', href: '/faq' },
];

export const heroMetrics: HeroMetric[] = [
  { icon: 'material-symbols:apartment', tone: 'bg-aqua/40', value: '15.000+', label: 'Kos Aktif Tersebar' },
  { icon: 'material-symbols:star-outline', tone: 'bg-mint-bright/50', value: '4.9 / 5.0', label: 'Rating Kepuasan' },
  { icon: 'material-symbols:news-outline', tone: 'bg-aqua-soft/60', value: '100% Bebas', label: 'Biaya Admin Ekstra' },
];

export const popularSearches = [
  'Dekat Stasiun Tebet',
  'UGM Pogung Jogja',
  'Kukusan UI Depok',
  'BSD Green Office',
  'Dipatiukur Bandung',
];

export const kosTypes = ['Semua Tipe Kos', 'Kos Putra', 'Kos Putri', 'Kos Campur', 'Kos Eksklusif'];

export const priceRanges = ['Semua Budget', '< Rp 1 juta', 'Rp 1 – 2 juta', 'Rp 2 – 3 juta', '> Rp 3 juta'];

/** Warna aksen kartu (keunggulan & langkah) — kelas Tailwind lengkap agar terdeteksi saat build. */
export const ACCENTS = {
  brand: { solid: 'bg-brand', soft: 'bg-brand/10', text: 'text-brand', shadow: 'shadow-[0_10px_15px_-3px_rgba(0,104,95,0.25)]' },
  green: { solid: 'bg-brand-green', soft: 'bg-brand-green/10', text: 'text-brand-green', shadow: 'shadow-[0_10px_15px_-3px_rgba(0,108,73,0.25)]' },
  light: { solid: 'bg-brand-light', soft: 'bg-brand-light/10', text: 'text-brand-light', shadow: 'shadow-[0_10px_15px_-3px_rgba(0,104,95,0.25)]' },
  sage: { solid: 'bg-sage', soft: 'bg-sage/10', text: 'text-sage', shadow: 'shadow-[0_10px_15px_-3px_rgba(56,100,92,0.25)]' },
} as const;

export const advantages: Advantage[] = [
  {
    title: 'Harga Transparan & Terjangkau',
    description:
      'Tidak ada markup harga atau biaya admin tersembunyi. Nilai sewa yang tertera adalah tarif resmi langsung dari pemilik kos dan terjamin sama persis saat kamu tiba di lokasi.',
    icon: 'material-symbols:price-check',
    badge: 'Jaminan Harga Resmi',
    accent: 'brand',
  },
  {
    title: '100% Terverifikasi & Asli',
    description:
      'Tim inspektor fisik kami mendatangi setiap kos, memvalidasi legalitas pemilik, memeriksa kebersihan fasilitas, serta mengambil dokumentasi foto asli tanpa filter berlebihan.',
    icon: 'material-symbols:fact-check-outline',
    badge: 'Survei Fisik Lapangan',
    accent: 'green',
  },
  {
    title: 'Pencarian Cepat & Akurat',
    description:
      'Cari kos berdasarkan radius gerbang kampus, waktu tempuh stasiun KRL/MRT, fasilitas spesifik (AC, parkir mobil, kamar mandi dalam), hingga kebijakan jam malam.',
    icon: 'material-symbols:filter-alt-outline',
    badge: 'Filter Cerdas 1-Klik',
    accent: 'light',
  },
  {
    title: 'Transaksi Aman & Terlindungi',
    description:
      'Dana sewa ditampung dalam escrow resmi KosPedia dan baru diteruskan ke pemilik setelah kamu check-in sukses. Garansi 100% uang kembali jika kamar berbeda dari deskripsi.',
    icon: 'material-symbols:lock-reset',
    badge: 'Garansi Escrow & CS 24/7',
    accent: 'sage',
  },
];

export const rentSteps: RentStep[] = [
  {
    title: 'Cari Kos Idaman',
    description:
      'Ketikkan kota, kampus impian, atau stasiun tujuan di kolom pencarian. Saring hasil berdasarkan tipe kos, budget bulanan, dan fasilitas wajib.',
    icon: 'material-symbols:manage-search',
    accent: 'brand',
  },
  {
    title: 'Cek Detail & Tur 360°',
    description:
      'Jelajahi foto kamar beresolusi tinggi, review jujur dari anak kos sebelumnya, ketersediaan kasur, hingga tata tertib kunjungan teman.',
    icon: 'material-symbols:view-in-ar-outline',
    accent: 'green',
  },
  {
    title: 'Chat Langsung Pemilik',
    description:
      'Gunakan fitur chat instan untuk menanyakan info parkiran, nego pembayaran tahunan, atau jadwalkan survei langsung sesuai waktu senggangmu.',
    icon: 'material-symbols:forum-outline',
    accent: 'light',
  },
  {
    title: 'Booking & Bayar Aman',
    description:
      'Kunci kamarmu lewat checkout instan (QRIS, VA Bank, Kartu Kredit). Pembayaran terlindungi garansi dan kamu siap ambil kunci untuk pindahan.',
    icon: 'material-symbols:key-outline',
    accent: 'sage',
  },
];

export const categories: KosCategory[] = [
  {
    id: 'putra',
    name: 'Kos Putra',
    description:
      'Khusus pria dengan lingkungan aman, area parkir motor/mobil luas, serta akses fleksibel jam malam bertanggung jawab untuk kuliah & lembur kerja.',
    icon: 'material-symbols:male',
    tone: 'bg-aqua/40',
    count: '3.420+ Kos',
    priceFrom: 'Mulai Rp 650rb/bln',
    accent: 'brand',
  },
  {
    id: 'putri',
    name: 'Kos Putri',
    description:
      'Khusus wanita dengan protokol keamanan 24 jam, CCTV berlapis, akses pintu gerbang digital lock, dan pengawasan penjaga kos ramah terpercaya.',
    icon: 'material-symbols:female',
    tone: 'bg-mint-bright/50',
    count: '4.150+ Kos',
    priceFrom: 'Mulai Rp 750rb/bln',
    accent: 'green',
  },
  {
    id: 'campur',
    name: 'Kos Campur',
    description:
      'Pilihan fleksibel bagi mahasiswa, ekspatriat, dan pekerja kantoran dengan zonasi lantai tertib, ruang bersama luas, dan aturan komunitas yang jelas.',
    icon: 'material-symbols:group-outline',
    tone: 'bg-brand-light/20',
    count: '5.800+ Kos',
    priceFrom: 'Mulai Rp 900rb/bln',
    accent: 'brand',
  },
  {
    id: 'eksklusif',
    name: 'Kos Eksklusif',
    description:
      'Fasilitas setara hotel bintang 3: Smart TV, AC inverter, water heater, cleaning service berkala, gym mini, hingga kolam renang & coworking space.',
    icon: 'material-symbols:hotel-class-outline',
    tone: 'bg-mint/40',
    count: '2.120+ Kos',
    priceFrom: 'Mulai Rp 2.2jt/bln',
    accent: 'brand',
  },
];
