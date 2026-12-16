export interface FaqEntry {
  icon: string;
  category: string;
  question: string;
  answer: string;
  keywords?: string[];
}

export interface PopularKeyword {
  label: string;
  query: string;
}

export const popularKeywords: PopularKeyword[] = [
  { label: 'Booking Kos Baru', query: 'Booking Kos' },
  { label: 'Jaminan Uang Kembali', query: 'Uang Kembali' },
  { label: 'Lapor Kerusakan AC', query: 'Kerusakan AC' },
  { label: 'Registrasi Juragan', query: 'Juragan Kos' },
  { label: 'Perpanjang Sewa', query: 'Perpanjang Sewa' },
];

export const faqEntries: FaqEntry[] = [
  {
    icon: 'material-symbols:person-search-outline',
    category: 'Pemesanan & Sewa',
    question: 'Bagaimana cara memesan kamar kos melalui HuniYuk?',
    answer:
      'Cari kos lewat kolom pencarian, buka detail kamar, lalu klik "Booking". Isi tanggal mulai sewa, pilih metode pembayaran, dan selesaikan pembayaran ke rekening escrow. Booking terkonfirmasi otomatis begitu pembayaran terverifikasi.',
    keywords: ['Booking Kos Baru', 'pesan kamar'],
  },
  {
    icon: 'material-symbols:calendar-month-outline',
    category: 'Pemesanan & Sewa',
    question: 'Bagaimana cara memperpanjang masa sewa kamar kos?',
    answer:
      'Tagihan perpanjangan sewa diterbitkan otomatis sebelum masa sewa berakhir di menu "Tagihan & Pembayaran" pada dashboard penyewa. Anda cukup membayar tagihan tersebut via QRIS atau Virtual Account untuk memperpanjang masa sewa tanpa perlu reservasi ulang.',
    keywords: ['Perpanjang Sewa', 'perpanjangan sewa'],
  },
  {
    icon: 'material-symbols:shield-outline',
    category: 'Pembayaran & Escrow',
    question: 'Apakah uang sewa saya aman jika kamar tidak sesuai dengan foto?',
    answer:
      'Aman. Dana sewa ditahan di rekening escrow HuniYuk dan baru diteruskan ke pemilik setelah kamu check-in. Jika kamar berbeda dari deskripsi, ajukan komplain dalam 1×24 jam dan dana dikembalikan 100%.',
    keywords: ['Jaminan Uang Kembali', 'refund'],
  },
  {
    icon: 'material-symbols:payments-outline',
    category: 'Pembayaran & Escrow',
    question: 'Metode pembayaran apa saja yang didukung?',
    answer:
      'QRIS, Virtual Account (BCA, Mandiri, BNI, BRI), e-wallet (GoPay, OVO), dan kartu kredit. Semua pembayaran terverifikasi otomatis 24/7 tanpa perlu kirim bukti transfer.',
  },
  {
    icon: 'material-symbols:build-outline',
    category: 'Kendala & Teknisi 24 Jam',
    question: 'Bagaimana jika terjadi kerusakan fasilitas kamar (AC rusak, kran bocor, listrik padam)?',
    answer:
      'Buat laporan dari menu "Laporan & Keluhan" di dashboard penyewa. Pengelola akan menugaskan teknisi dan kamu bisa memantau statusnya. Untuk kondisi darurat (pipa pecah, korsleting), hubungi hotline teknisi 24 jam.',
  },
  {
    icon: 'material-symbols:currency-exchange',
    category: 'Check-in & Deposit',
    question: 'Kapan dan bagaimana uang deposit kamar saya dikembalikan saat selesai sewa?',
    answer:
      'Setelah check-out, pengelola melakukan inspeksi kamar dengan formulir cek inventaris. Jika tidak ada kerusakan, deposit dikembalikan ke rekening kamu maksimal 3 hari kerja.',
  },
  {
    icon: 'material-symbols:event-available-outline',
    category: 'Pemesanan & Sewa',
    question: 'Apakah bisa mengajukan survei kamar kos secara langsung sebelum membayar?',
    answer:
      'Bisa. Gunakan fitur chat untuk menjadwalkan survei langsung dengan pemilik kos, atau manfaatkan tur virtual 360° di halaman detail kos.',
  },
  {
    icon: 'material-symbols:wifi',
    category: 'Check-in & Fasilitas',
    question: 'Bagaimana pembagian token listrik dan kecepatan akses internet WiFi kos?',
    answer:
      'Ketentuan listrik (termasuk sewa atau token per kamar) dan kecepatan WiFi tercantum di detail tiap kos. Info sandi WiFi tersedia di kartu "Informasi Penting Kos" pada dashboard penyewa.',
  },
  {
    icon: 'material-symbols:storefront-outline',
    category: 'Kemitraan Juragan Kos',
    question: 'Bagaimana prosedur mendaftarkan properti kos saya ke HuniYuk & jadwal pencairan dana?',
    answer:
      'Daftar sebagai Pemilik Kos, lengkapi data properti dan dokumen legalitas, lalu tim kami menjadwalkan survei verifikasi. Dana sewa dicairkan ke rekening pemilik H+1 setelah penyewa check-in.',
    keywords: ['Registrasi Juragan', 'daftar pemilik'],
  },
];

export const escrowSteps = [
  'Pilih Kos & Bayar ke Escrow',
  'Inspeksi Kamar saat Check-In (1×24 Jam)',
  'Pencairan Dana ke Pemilik Kos',
];

export const helpActions = [
  {
    icon: 'material-symbols:chat-outline',
    badge: '< 3 mnt',
    title: 'Chat WhatsApp',
    desc: 'Tanya jadwal survei, refund, & booking',
    cta: 'Mulai Chat',
    href: 'https://wa.me/628970245793',
    accent: 'mint' as const,
  },
  {
    icon: 'material-symbols:mail-outline',
    badge: 'Resmi',
    title: 'Kirim Email',
    desc: 'halo@huniyuk.id untuk keluhan formal',
    cta: 'Tulis Email',
    href: 'mailto:halo@huniyuk.id',
    accent: 'neutral' as const,
  },
];

export const trustPillars = [
  {
    icon: 'material-symbols:shield-lock-outline',
    title: 'Escrow Garansi 100%',
    desc: 'Uang ditahan aman sampai proses serah terima kunci kamar tuntas terverifikasi.',
  },
  {
    icon: 'material-symbols:speed-outline',
    title: 'Respon Cepat < 3 Menit',
    desc: 'Layanan bantuan interaktif WhatsApp aktif 7 hari sepekan melayani Anda.',
  },
  {
    icon: 'material-symbols:engineering-outline',
    title: 'Tim Teknisi Darurat 24/7',
    desc: 'Mitra perbaikan bersertifikat tiba dalam 2 jam untuk kerusakan pipa & kelistrikan.',
  },
];
