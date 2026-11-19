// Data contoh dari frame Figma "Notifikasi" (1123:868). Backend belum punya endpoint notifikasi.
export type NotificationCategory = 'billing' | 'room' | 'report' | 'promo' | 'security';
export type NotificationGroup = 'today' | 'yesterday' | 'week';

export type NotificationAction =
  | { kind: 'link'; label: string; to: string; primary?: boolean; icon?: string }
  | { kind: 'ack'; label: string }
  | { kind: 'download'; label: string; note: string }
  | { kind: 'copy'; label: string; value: string }
  | { kind: 'share'; label: string; value: string };

export interface AppNotification {
  id: string;
  category: NotificationCategory;
  group: NotificationGroup;
  tag: string;
  title: string;
  time: string;
  body: string;
  /** Potongan teks yang ditebalkan di dalam body. */
  highlight?: string;
  footnote?: string;
  read: boolean;
  actions: NotificationAction[];
}

export const CATEGORY_META: Record<NotificationCategory, { label: string; icon: string; tone: string }> = {
  billing: { label: 'Tagihan & Pembayaran', icon: 'material-symbols:receipt-long-outline', tone: 'bg-amber-100 text-amber-700' },
  room: { label: 'Info Kamar & Fasilitas', icon: 'material-symbols:campaign-outline', tone: 'bg-sky-100 text-sky-700' },
  report: { label: 'Laporan & Keluhan', icon: 'material-symbols:build-outline', tone: 'bg-brand/10 text-brand' },
  promo: { label: 'Promo & Komunitas', icon: 'material-symbols:redeem', tone: 'bg-fuchsia-100 text-fuchsia-700' },
  security: { label: 'Keamanan Akun', icon: 'material-symbols:shield-lock-outline', tone: 'bg-slate-100 text-slate-700' },
};

export const FILTER_CATEGORIES: NotificationCategory[] = ['billing', 'room', 'report', 'promo'];

export const GROUP_LABEL: Record<NotificationGroup, string> = {
  today: 'Hari Ini (Terbaru)',
  yesterday: 'Kemarin',
  week: 'Minggu Ini',
};

export const notifications: AppNotification[] = [
  {
    id: 'n1',
    category: 'billing',
    group: 'today',
    tag: 'Jatuh Tempo',
    title: 'Tagihan Sewa Bulan Maret 2025 Telah Terbit',
    time: '10 menit yang lalu',
    body: 'Tagihan sewa untuk Kamar Deluxe #204 (Griya Asri Harmoni) sebesar Rp 1.850.000 jatuh tempo pada tanggal 10 Maret 2025. Segera lakukan pembayaran untuk menghindari denda keterlambatan.',
    read: false,
    actions: [
      { kind: 'link', label: 'Bayar Sekarang', to: '/penyewa#tagihan', primary: true, icon: 'material-symbols:payments-outline' },
      { kind: 'link', label: 'Lihat Rincian Tagihan', to: '/penyewa#tagihan' },
    ],
  },
  {
    id: 'n2',
    category: 'report',
    group: 'today',
    tag: 'Dalam Pengerjaan',
    title: 'Laporan Kerusakan AC Sedang Ditangani',
    time: '2 jam yang lalu',
    body: 'Teknisi Pak Joko telah ditugaskan oleh pengelola Griya Asri Harmoni untuk pengecekan dan servis filter AC kamar Anda pada pukul 14:00 WIB hari ini.',
    read: false,
    actions: [
      { kind: 'link', label: 'Detail Tiket #TKT-402', to: '/penyewa#laporan', primary: true, icon: 'material-symbols:confirmation-number-outline' },
      { kind: 'link', label: 'Hubungi Teknisi', to: 'https://wa.me/628970245793', icon: 'material-symbols:call-outline' },
    ],
  },
  {
    id: 'n3',
    category: 'room',
    group: 'today',
    tag: 'Pengumuman Kos',
    title: 'Pengumuman Pengurasan Toren Air Bersih',
    time: '5 jam yang lalu',
    body: 'Pemberitahuan dari pengelola Griya Asri Harmoni: Akan dilakukan pembersihan toren air pada hari Sabtu, pukul 09.00 - 11.00 WIB. Pasokan air akan dimatikan sementara selama proses sterilisasi tangki.',
    footnote: 'Diposkan oleh Pengelola Utama',
    read: false,
    actions: [{ kind: 'ack', label: 'Saya Mengerti' }],
  },
  {
    id: 'n4',
    category: 'security',
    group: 'yesterday',
    tag: 'Keamanan Akun',
    title: 'Profil & Rekening Pengembalian Deposit Diperbarui',
    time: 'Kemarin, 16:45 WIB',
    body: 'Perubahan informasi rekening pengembalian deposit (BCA •••• 9812 a.n Sarah Annisa) telah tersimpan dengan aman menggunakan enkripsi platform.',
    read: true,
    actions: [{ kind: 'link', label: 'Cek Pengaturan Akun', to: '/profil' }],
  },
  {
    id: 'n5',
    category: 'billing',
    group: 'yesterday',
    tag: 'Pembayaran Lunas',
    title: 'Pembayaran Sewa Bulan Februari 2025 Terverifikasi',
    time: 'Kemarin, 09:12 WIB',
    body: 'Kuitansi digital resmi nomor #INV-202502-089 senilai Rp 1.850.000 telah lunas dan siap diunduh untuk arsip Anda.',
    highlight: '#INV-202502-089',
    read: true,
    actions: [{ kind: 'download', label: 'Unduh Kuitansi (PDF)', note: 'Ukuran: 184 KB' }],
  },
  {
    id: 'n6',
    category: 'promo',
    group: 'week',
    tag: 'Program Eksklusif',
    title: 'Cashback Rp 50.000 untuk Rekomendasi Teman!',
    time: '3 hari yang lalu',
    body: 'Ajak rekan kuliah atau kantor Anda tinggal di jaringan KosPedia menggunakan kode referral SARAHKOS24 dan dapatkan potongan sewa langsung bulan depan.',
    highlight: 'SARAHKOS24',
    read: true,
    actions: [
      { kind: 'share', label: 'Bagikan Kode', value: 'Pakai kode SARAHKOS24 di HuniYuk dan dapatkan potongan sewa!' },
      { kind: 'copy', label: 'Salin Kode', value: 'SARAHKOS24' },
    ],
  },
];
