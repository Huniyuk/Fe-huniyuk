// Data contoh Dashboard Penyewa. Backend belum punya endpoint kos/kamar/tagihan;
// saat tersedia, ganti dengan hook TanStack Query di folder api/ & hooks/ fitur ini.
// Ikon memakai nama Iconify (mayoritas "material-symbols" sesuai desain Figma).
import type { FooterLink, HeaderUser, NavItem } from '@/shared/components/layout/layout.type';
import { PATHS } from '@/shared/config/paths';
import type { ActivityItem, Bill, ImportantInfo, RoomDetail, StatItem } from '@/features/tenant-dashboard/types/tenant-dashboard.type';

export const demoTenant: HeaderUser = {
  fullName: 'Satriya kumara R R',
  firstName: 'Satriya',
  avatarUrl: '/images/avatar-satriya.png',
};

export const navItems: NavItem[] = [
  { label: 'Kamar Saya', href: PATHS.tenant, active: true },
  { label: 'Tagihan & Pembayaran', href: PATHS.tenantBilling },
  { label: 'Laporan & Keluhan', href: PATHS.tenantComplaints },
  { label: 'Bantuan', href: '#informasi' },
];

export const notificationCount = 10;

export const bill: Bill = {
  period: 'Juni 2025',
  dueLabel: 'Due: 15 Jun',
  items: [
    { label: 'Sewa Pokok Kamar 204', amount: 1650000 },
    { label: 'Deposit Listrik & Air', amount: 150000 },
    { label: 'Biaya Layanan & Sampah', amount: 50000 },
  ],
  paymentMethods: ['QRIS', 'BCA VA', 'Mandiri', 'GoPay', 'OVO'],
  note: 'Terverifikasi otomatis 24/7 tanpa perlu kirim struk fisik.',
};

export const stats: StatItem[] = [
  {
    id: 'status',
    icon: 'material-symbols:king-bed',
    tone: 'teal',
    badge: { label: 'Aktif', tone: 'success', dot: true, weight: 'medium' },
    label: 'Status Kamar',
    value: 'Aktif Terverifikasi',
    valueSize: 'md',
    description: 'Kos Griya Asri Harmoni, Lt. 2 - No. 204',
    footer: { type: 'tag', label: 'Tipe Eksklusif (AC + KM Dalam)' },
  },
  {
    id: 'lease',
    icon: 'material-symbols:schedule-outline',
    tone: 'indigo',
    meta: 'Periode 2024/2025',
    label: 'Sisa Masa Sewa',
    value: '42 Hari Lagi',
    valueSize: 'lg',
    description: 'Jatuh tempo: 15 Juli 2025',
    footer: { type: 'progress', percent: 72, caption: 'Terlewati: 72%', link: { label: 'Perpanjang Sewa →', href: '#' } },
  },
  {
    id: 'bill',
    icon: 'material-symbols:receipt-long-outline',
    tone: 'danger',
    badge: { label: 'Belum Dibayar', tone: 'danger' },
    label: 'Tagihan Bulan Ini',
    amount: bill.items.reduce((sum, item) => sum + item.amount, 0),
    valueSize: 'lg',
    highlight: true,
    description: 'Sewa Juni + Listrik & Air (Due in 5 days)',
    footer: { type: 'link', label: 'Bayar Sekarang', href: '#tagihan', icon: 'material-symbols:arrow-forward', bold: true },
  },
  {
    id: 'ticket',
    icon: 'material-symbols:construction',
    tone: 'sage',
    badge: { label: 'Sedang Ditangani', tone: 'info', dot: true },
    label: 'Tiket Layanan Aktif',
    value: '1 Laporan Diproses',
    valueSize: 'md',
    description: 'Perbaikan AC Kamar (Teknisi dijadwalkan)',
    footer: { type: 'link', label: 'Lihat Detail Laporan', href: PATHS.tenantComplaints, icon: 'material-symbols:open-in-new' },
  },
];

export const room: RoomDetail = {
  number: '204',
  photo: '/images/room-204.jpg',
  photoAlt: 'Kamar 204: kasur queen, meja kerja, dan jendela besar',
  verifiedLabel: '100% Sesuai Unit',
  category: 'Kost Eksklusif Senopati',
  name: 'Kos Griya Asri Harmoni',
  address: 'Jl. Senopati Dalam No. 12, Kebayoran Baru, Jakarta Selatan',
  facilities: [
    { icon: 'material-symbols:wifi', label: 'Wi-Fi 100 Mbps' },
    { icon: 'material-symbols:ac-unit', label: 'AC Daikin 1 PK' },
    { icon: 'material-symbols:shower', label: 'KM Dalam & Water Heater' },
    { icon: 'material-symbols:bed', label: 'Springbed Queen' },
    { icon: 'material-symbols:desk', label: 'Meja Kerja & Kursi Ergonomis' },
    { icon: 'material-symbols:cleaning-services-outline', label: 'Cleaning Mingguan' },
  ],
  manager: {
    initials: 'PB',
    name: 'Pak Bambull (Pengelola Kos)',
    phone: '+62 38-5498-5505',
    hours: '08:00 - 21:00',
    whatsapp: 'https://wa.me/6283854985505',
  },
};

export const activities: ActivityItem[] = [
  {
    id: 'paket',
    icon: 'material-symbols:inventory-2-outline',
    tone: 'teal',
    title: 'Paket Pengiriman Tiba di Resepsionis',
    time: 'Hari ini, 10:15',
    description: 'Paket dari Tokopedia • Kurir: JNE (Resi #882193021). Silakan ambil di loker depan pos sekuriti.',
    status: { label: 'Siap Diambil', tone: 'success' },
  },
  {
    id: 'tiket-ac',
    icon: 'material-symbols:build-circle-outline',
    tone: 'indigoSage',
    title: 'Laporan AC Kurang Dingin - Tiket #KP-2041',
    time: 'Kemarin, 14:20',
    description: 'Laporan diterima pengelola. Teknisi AC dijadwalkan hadir besok pagi pukul 10:00 WIB.',
    status: { label: 'Terjadwal', tone: 'info' },
  },
  {
    id: 'bayar-mei',
    icon: 'material-symbols:check-circle-outline',
    tone: 'mint',
    title: 'Pembayaran Sewa Mei 2025 - Berhasil',
    time: '15 Mei 2025',
    description: 'Pembayaran lunas via BCA Virtual Account • INV/KP/202505/0029',
    amount: 1850000,
    amountNote: 'Lunas',
  },
];

export const importantInfo: ImportantInfo = {
  wifi: {
    label: 'Wi-Fi LT 2 (5G)',
    ssid: 'GriyaHarmoni_L2',
    // TODO: ganti dengan sandi Wi-Fi asli (atau ambil dari API).
    password: 'GANTI_DENGAN_SANDI_WIFI',
  },
  guestHours: {
    title: 'Batas Tamu Berkunjung',
    description: 'Tamu luar diperkenankan hingga pukul 22:00 WIB di ruang bersama lobi lt. 1.',
  },
  security: {
    title: 'Pos Keamanan & Satpam',
    contactName: 'Pak Sugeng',
    phone: '+62 813-9876-5432',
    note: '(Darurat 24 Jam)',
  },
};

export const footerLinks: FooterLink[] = [
  { label: 'Kebijakan Hunian', href: '#' },
  { label: 'Pusat Bantuan', href: '#' },
  { label: 'Kontak Darurat Kos', href: '#informasi' },
];