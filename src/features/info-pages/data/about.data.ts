export const aboutMetrics = [
  { label: 'Listing Aktif', value: '15.000+', note: 'Kamar Terverifikasi Lapangan', icon: 'material-symbols:bed-outline' },
  { label: 'Mitra Hunian', value: '850+', note: 'Mitra Juragan Kos Terdaftar', icon: 'material-symbols:storefront-outline' },
  { label: 'Retensi Penghuni', value: '98.4%', note: 'Tingkat Kepuasan & Perpanjangan', icon: 'material-symbols:sentiment-satisfied-outline' },
  { label: 'Jangkauan Wilayah', value: '18 Kota', note: 'Pusat Kampus & Koridor Bisnis', icon: 'material-symbols:verified-user-outline' },
];

export const storyParagraphs = [
  'Berawal pada tahun 2021, tim pendiri HuniYuk mengalami langsung rumitnya merantau di Jakarta, Bandung, dan Yogyakarta. Menemukan kamar kos yang sesuai dengan foto brosur acap kali berakhir dengan kekecewaan: kamar mandi bocor, sinyal internet tidak layak kerja, hingga pungutan listrik mendadak yang tidak transparan.',
  'Di sisi lain, para Juragan Kos yang mayoritas adalah keluarga pensiunan menghadapi kerepotan pembukuan manual, penghuni menunggak berbulan-bulan, serta kesulitan memasarkan kamar kosong di luar masa penerimaan mahasiswa baru.',
  'HuniYuk menjembatani dua kutub tersebut. Kami memadukan verifikasi fisik berlapis oleh tim kurator lapangan dengan perangkat lunak manajemen properti pintar. Hasilnya adalah hunian yang aman, biaya yang adil, serta bisnis kos yang berkelanjutan dan bermartabat.',
];

export const storyHighlights = [
  { icon: 'material-symbols:verified-rounded', label: '100% Foto Realita' },
  { icon: 'material-symbols:account-balance-rounded', label: 'Rekening Bersama Terpadu' },
  { icon: 'material-symbols:support-agent-rounded', label: 'Layanan Darurat 24/7' },
];

export const missions = [
  {
    icon: 'material-symbols:photo-camera-outline',
    iconTone: 'bg-[#A7F3E6] text-[#00685F]',
    title: 'Transparansi 100% Tanpa Biaya Tersembunyi',
    desc: 'Semua foto kamar, fasilitas WiFi, air mandi, token listrik, dan kebijakan tamu dipaparkan apa adanya setelah inspeksi fisik menyeluruh.',
  },
  {
    icon: 'material-symbols:payments-outline',
    iconTone: 'bg-[#86EFAC] text-[#00685F]',
    title: 'Memberdayakan Juragan Kos Tradisional',
    desc: 'Memberikan sistem kasir otomatis, reminder tagihan WhatsApp, dan laporan keuangan berbasis cloud tanpa biaya perangkat lunak rumit.',
  },
  {
    icon: 'material-symbols:lock-outline',
    iconTone: 'bg-[#ECECFA] text-[#1E293B]',
    title: 'Jaminan Perlindungan Escrow & Penanganan Komplain',
    desc: 'Uang sewa diteruskan ke pemilik setelah penghuni check-in dengan aman, didukung tim resolusi cepat untuk kendala fasilitas dalam 24 jam.',
  },
];

export interface FeatureCard {
  icon: string;
  tagIcon: string;
  eyebrow: string;
  title: string;
  desc: string;
  tag: string;
}

export const coreValues: FeatureCard[] = [
  {
    icon: 'material-symbols:fact-check-outline',
    tagIcon: 'material-symbols:shield-outline',
    eyebrow: '01 / INTEGRITAS',
    title: 'Transparansi Tanpa Kompromi',
    desc: 'Semua info kamar, denah, biaya utilitas listrik & air, hingga aturan jam malam dipaparkan secara jujur dan telah diverifikasi langsung oleh tim kurator kami.',
    tag: 'Garansi Kebenaran Data',
  },
  {
    icon: 'material-symbols:verified-user-outline',
    tagIcon: 'material-symbols:lock-outline',
    eyebrow: '02 / PROTEKSI',
    title: 'Kenyamanan & Keamanan',
    desc: 'Integrasi akses kunci pintar digital (smart lock), verifikasi e-KTP resmi bagi setiap calon penghuni, serta sistem proteksi uang deposit yang aman dan fleksibel.',
    tag: 'Sistem Terenkripsi',
  },
  {
    icon: 'material-symbols:smartphone',
    tagIcon: 'material-symbols:touch-app-outline',
    eyebrow: '03 / SIMPLISITAS',
    title: 'Kemudahan Teknologi',
    desc: 'Sewa kos, bayar via Virtual Account dan e-Wallet, hingga lapor kerusakan AC dan pipa air dalam genggaman satu aplikasi tanpa perlu telepon berulang kali.',
    tag: '1-Klik Penyelesaian',
  },
  {
    icon: 'material-symbols:handshake-outline',
    tagIcon: 'material-symbols:trending-up',
    eyebrow: '04 / KOLABORASI',
    title: 'Tumbuh Bersama Juragan',
    desc: 'Dukungan pendampingan bisnis, pemasaran kamar otomatis multi-channel, dan laporan laba-rugi transparan untuk memastikan investasi kos menghasilkan dividen optimal.',
    tag: 'Edukasi Bisnis Rutin',
  },
];

export const servicePillars: FeatureCard[] = [
  {
    icon: 'material-symbols:assignment-turned-in-rounded',
    tagIcon: 'material-symbols:check-circle',
    eyebrow: 'Pilar 01',
    title: 'Inspeksi & Kurasi Fisik 36 Titik',
    desc: 'Tim kurator memastikan keaslian foto kamar, kestabilan WiFi, sanitasi toilet, ventilasi, dan keamanan lingkungan sebelum listing tayang.',
    tag: 'Terverifikasi Lapangan',
  },
  {
    icon: 'material-symbols:account-balance-wallet',
    tagIcon: 'material-symbols:verified-user',
    eyebrow: 'Pilar 02',
    title: 'Sistem Pembayaran Escrow Rekening Bersama',
    desc: 'Dana sewa ditahan dengan aman dan hanya diteruskan ke pemilik setelah penghuni check-in dan mengonfirmasi kondisi kamar sesuai deskripsi.',
    tag: '100% Dana Terlindungi',
  },
  {
    icon: 'material-symbols:support-agent-rounded',
    tagIcon: 'material-symbols:bolt',
    eyebrow: 'Pilar 03',
    title: 'Bantuan Tanggap Darurat & Teknisi',
    desc: 'Layanan bantuan langsung dari HuniYuk jika terjadi kendala fasilitas (pipa bocor, AC mati, kelistrikan) dengan koordinasi teknisi resmi.',
    tag: 'Respon Cepat <2 Jam',
  },
  {
    icon: 'material-symbols:assignment-turned-in-rounded',
    tagIcon: 'material-symbols:check-circle-outline',
    eyebrow: 'Pilar 04',
    title: 'Jaminan Bebas Biaya Terselubung',
    desc: 'Harga sewa transparan mencakup rincian listrik, air, deposit, hingga biaya kebersihan tanpa ada pungutan tak terduga.',
    tag: 'Rincian Transparan',
  },
];
