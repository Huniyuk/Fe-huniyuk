// Konten halaman "Tentang kami" (Figma 1123:1991).
export const aboutMetrics = [
  { label: 'Listing Aktif', value: '15.000+', note: 'Kamar Terverifikasi Lapangan', icon: 'material-symbols:bed-outline' },
  { label: 'Mitra Hunian', value: '850+', note: 'Mitra Juragan Kos Terdaftar', icon: 'material-symbols:handshake-outline' },
  { label: 'Retensi Penghuni', value: '98.4%', note: 'Tingkat Kepuasan & Perpanjangan', icon: 'material-symbols:favorite-outline' },
  { label: 'Jangkauan Wilayah', value: '18 Kota', note: 'Pusat Kampus & Koridor Bisnis', icon: 'material-symbols:location-city' },
];

export const storyParagraphs = [
  'Berawal pada tahun 2021, tim pendiri HuniYuk mengalami langsung rumitnya merantau di Jakarta, Bandung, dan Yogyakarta. Menemukan kamar kos yang sesuai dengan foto brosur acap kali berakhir dengan kekecewaan: kamar mandi bocor, sinyal internet tidak layak kerja, hingga pungutan listrik mendadak yang tidak transparan.',
  'Di sisi lain, para Juragan Kos yang mayoritas adalah keluarga pensiunan menghadapi kerepotan pembukuan manual, penghuni menunggak berbulan-bulan, serta kesulitan memasarkan kamar kosong di luar masa penerimaan mahasiswa baru.',
  'HuniYuk menjembatani dua kutub tersebut. Kami memadukan verifikasi fisik berlapis oleh tim kurator lapangan dengan perangkat lunak manajemen properti pintar. Hasilnya adalah hunian yang aman, biaya yang adil, serta bisnis kos yang berkelanjutan dan bermartabat.',
];

export const storyHighlights = [
  { icon: 'material-symbols:photo-camera-outline', label: '100% Foto Realita' },
  { icon: 'material-symbols:account-balance-outline', label: 'Rekening Bersama Terpadu' },
  { icon: 'material-symbols:support-agent', label: 'Layanan Darurat 24/7' },
];

export const missions = [
  {
    title: 'Transparansi 100% Tanpa Biaya Tersembunyi',
    desc: 'Semua foto kamar, fasilitas WiFi, air mandi, token listrik, dan kebijakan tamu dipaparkan apa adanya setelah inspeksi fisik menyeluruh.',
  },
  {
    title: 'Memberdayakan Juragan Kos Tradisional',
    desc: 'Memberikan sistem kasir otomatis, reminder tagihan WhatsApp, dan laporan keuangan berbasis cloud tanpa biaya perangkat lunak rumit.',
  },
  {
    title: 'Jaminan Perlindungan Escrow & Penanganan Komplain',
    desc: 'Uang sewa diteruskan ke pemilik setelah penghuni check-in dengan aman, didukung tim resolusi cepat untuk kendala fasilitas dalam 24 jam.',
  },
];

export interface FeatureCard {
  icon: string;
  eyebrow: string;
  title: string;
  desc: string;
  tag: string;
}

export const coreValues: FeatureCard[] = [
  {
    icon: 'material-symbols:verified-outline',
    eyebrow: '01 / Integritas',
    title: 'Transparansi Tanpa Kompromi',
    desc: 'Semua info kamar, denah, biaya utilitas listrik & air, hingga aturan jam malam dipaparkan secara jujur dan telah diverifikasi langsung oleh tim kurator kami.',
    tag: 'Garansi Kebenaran Data',
  },
  {
    icon: 'material-symbols:shield-lock-outline',
    eyebrow: '02 / Proteksi',
    title: 'Kenyamanan & Keamanan',
    desc: 'Integrasi akses kunci pintar digital (smart lock), verifikasi e-KTP resmi bagi setiap calon penghuni, serta sistem proteksi uang deposit yang aman dan fleksibel.',
    tag: 'Sistem Terenkripsi',
  },
  {
    icon: 'material-symbols:touch-app-outline',
    eyebrow: '03 / Simplisitas',
    title: 'Kemudahan Teknologi',
    desc: 'Sewa kos, bayar via Virtual Account dan e-Wallet, hingga lapor kerusakan AC dan pipa air dalam genggaman satu aplikasi tanpa perlu telepon berulang kali.',
    tag: '1-Klik Penyelesaian',
  },
  {
    icon: 'material-symbols:diversity-3',
    eyebrow: '04 / Kolaborasi',
    title: 'Tumbuh Bersama Juragan',
    desc: 'Dukungan pendampingan bisnis, pemasaran kamar otomatis multi-channel, dan laporan laba-rugi transparan untuk memastikan investasi kos menghasilkan dividen optimal.',
    tag: 'Edukasi Bisnis Rutin',
  },
];

export const servicePillars: FeatureCard[] = [
  {
    icon: 'material-symbols:fact-check-outline',
    eyebrow: 'Pilar 01',
    title: 'Inspeksi & Kurasi Fisik 36 Titik',
    desc: 'Tim kurator memastikan keaslian foto kamar, kestabilan WiFi, sanitasi toilet, ventilasi, dan keamanan lingkungan sebelum listing tayang.',
    tag: 'Terverifikasi Lapangan',
  },
  {
    icon: 'material-symbols:account-balance-wallet-outline',
    eyebrow: 'Pilar 02',
    title: 'Sistem Pembayaran Escrow Rekening Bersama',
    desc: 'Dana sewa ditahan dengan aman dan hanya diteruskan ke pemilik setelah penghuni check-in dan mengonfirmasi kondisi kamar sesuai deskripsi.',
    tag: '100% Dana Terlindungi',
  },
  {
    icon: 'material-symbols:engineering-outline',
    eyebrow: 'Pilar 03',
    title: 'Bantuan Tanggap Darurat & Teknisi 24/7',
    desc: 'Layanan bantuan langsung dari HuniYuk jika terjadi kendala fasilitas (pipa bocor, AC mati, kelistrikan) dengan koordinasi teknisi resmi.',
    tag: 'Respon Cepat <2 Jam',
  },
  {
    icon: 'material-symbols:receipt-long-outline',
    eyebrow: 'Pilar 04',
    title: 'Jaminan Bebas Biaya Terselubung',
    desc: 'Harga sewa transparan mencakup rincian listrik, air, deposit, hingga biaya kebersihan tanpa ada pungutan tak terduga.',
    tag: 'Rincian Transparan',
  },
];
