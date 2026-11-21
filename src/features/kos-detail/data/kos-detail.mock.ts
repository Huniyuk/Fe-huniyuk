// Data contoh dari frame Figma "Detail Kamar" (1324:66). Ganti dengan respons API katalog kos saat endpoint tersedia.
import type { KosDetail, RentDuration } from '@/features/kos-detail/types/kos-detail.type';

export const RENT_DURATIONS: RentDuration[] = [
  { months: 1, label: '1 Bulan', discount: 0 },
  { months: 3, label: '3 Bln', discount: 0.05 },
  { months: 6, label: '6 Bln', discount: 0.1 },
  { months: 12, label: '1 Tahun', discount: 0.15 },
];

export const kosDetailMock: KosDetail = {
  id: 'griya-asri-harmoni',
  name: 'Kos Griya Asri Harmoni',
  roomName: 'Kamar Deluxe Eksklusif',
  breadcrumb: ['Cari Kos', 'DKI Jakarta', 'Jakarta Selatan', 'Kos Griya Asri Harmoni - Kamar Deluxe 204'],
  photos: [
    { src: '/images/kos-detail/room-bedroom.jpg', alt: 'Kamar tidur Deluxe 204 dengan kasur queen dan jendela besar' },
    { src: '/images/kos-detail/room-bathroom.jpg', alt: 'Kamar mandi dalam dengan shower kaca dan water heater', caption: 'Kamar Mandi Dalam' },
    { src: '/images/kos-detail/room-workspace.jpg', alt: 'Area meja kerja menghadap jendela', caption: 'Area Meja Kerja' },
    { src: '/images/kos-detail/building-front.jpg', alt: 'Tampak depan gedung Kos Griya Asri Harmoni' },
    { src: '/images/kos-detail/building-front.jpg', alt: 'Fasad gedung Kos Griya Asri Harmoni di malam hari' },
  ],
  totalPhotos: 12,
  chips: [
    { icon: 'material-symbols:kid-star-outline', label: 'Tipe Eksklusif', tone: 'brand' },
    { icon: 'material-symbols:groups-outline', label: 'Kos Campur (Pria & Wanita)', tone: 'neutral' },
    { icon: 'material-symbols:local-fire-department-outline', label: 'Sisa 2 Kamar Lagi!', tone: 'danger' },
  ],
  address: 'Jl. Senopati Dalam No. 12, Kebayoran Baru, Jakarta Selatan',
  rating: 4.9,
  reviews: 48,
  verifiedLabel: '100% Terverifikasi KosPedia Sesuai Foto',
  owner: {
    name: 'Bambang Sudiro, S.E.',
    badge: 'Superhost Juragan',
    since: 'Pemilik & Pengelola Kos Sejak 2019',
    responseTime: 'Respon Cepat (< 15 menit)',
    satisfaction: 'Tingkat Kepuasan 99%',
    avatar: '/images/kos-detail/owner-avatar.jpg',
    whatsapp: '6281289765432',
    online: true,
  },
  specs: [
    { icon: 'material-symbols:aspect-ratio-outline', label: 'Ukuran Kamar', value: '4 x 4 m (16 m²)' },
    { icon: 'material-symbols:electrical-services', label: 'Listrik & Air', value: 'Sudah Termasuk' },
    { icon: 'material-symbols:stairs-2', label: 'Posisi Lantai', value: 'Lantai 2' },
    { icon: 'material-symbols:person-outline', label: 'Maks. Penghuni', value: '1 - 2 Orang' },
  ],
  facilities: [
    { icon: 'material-symbols:mode-fan-outline', title: 'AC Daikin 1 PK', description: 'Dingin & senyap' },
    { icon: 'material-symbols:bed-outline', title: 'Kasur Springbed Queen', description: '160×200 + Bantal & Sprei' },
    { icon: 'material-symbols:shower-outline', title: 'Kamar Mandi Dalam', description: 'Water heater & kloset duduk' },
    { icon: 'material-symbols:desk', title: 'Meja & Kursi Kerja', description: 'Desain ergonomis' },
    { icon: 'material-symbols:checkroom', title: 'Lemari Pakaian 2 Pintu', description: 'Cermin rias full body' },
    { icon: 'material-symbols:wifi', title: 'Wi-Fi Cepat 100 Mbps', description: 'Koneksi dedicated stabil' },
    { icon: 'material-symbols:tv-outline', title: 'Smart TV 32"', description: 'Support Netflix & YouTube' },
    { icon: 'material-symbols:window-outline', title: 'Jendela Hadap Luar', description: 'Sirkulasi udara & sinar asri' },
  ],
  rules: [
    {
      icon: 'material-symbols:key-outline',
      title: 'Akses Gerbang 24 Jam',
      description: 'Penghuni dibekali Smart Access Card & PIN pintu utama tanpa jam malam kaku.',
      tone: 'mint',
    },
    {
      icon: 'material-symbols:door-open-outline',
      title: 'Kebijakan Tamu Berkunjung',
      description: 'Tamu lawan jenis diterima di living room bersama. Dilarang menginap tanpa persetujuan.',
      tone: 'amber',
    },
    {
      icon: 'material-symbols:smoke-free',
      title: 'Bebas Asap Rokok di Kamar',
      description: 'Merokok hanya diizinkan di rooftop dan outdoor garden area santai.',
      tone: 'red',
    },
    {
      icon: 'material-symbols:pets',
      title: 'Hewan Peliharaan',
      description: 'Tidak diperkenankan membawa hewan peliharaan demi kenyamanan bersama.',
      tone: 'indigo',
    },
  ],
  location: {
    area: 'Senopati, Kebayoran Baru - Kawasan elite strategis dekat SCBD Jakarta.',
    mapQuery: 'Jl. Senopati Dalam, Kebayoran Baru, Jakarta Selatan',
    highlight: '5 Menit ke Halte Busway Senopati & Pacific Place SCBD',
    nearby: [
      { label: 'Stasiun MRT', value: 'Istora Mandiri (7 mnt)' },
      { label: 'Kampus Terdekat', value: 'Univ. Bakrie / Atma (10 mnt)' },
      { label: 'Minimarket & Kuliner', value: 'Jalan Kaki 2 Menit' },
      { label: 'Pusat Bisnis', value: 'SCBD Sudirman (5 mnt)' },
    ],
  },
  pricing: {
    monthly: 1_850_000,
    original: 2_050_000,
    deposit: 500_000,
    promoLabel: 'Promo Spesial',
    maxOccupants: 2,
  },
};
