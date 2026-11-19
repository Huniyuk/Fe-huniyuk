// Data contoh Dashboard Admin (dari desain Figma). Ganti dengan API saat tersedia.
import type { NavItem } from '@/shared/components/layout/layout.type';
import type {
  AdminMetric,
  EscrowTransaction,
  PartnerApplication,
  ServiceHealth,
  SupportTicket,
  UserBreakdown,
} from '@/features/admin-dashboard/types/admin-dashboard.type';

export const adminNav: NavItem[] = [
  { label: 'Manajemen', href: '#kemitraan', active: true },
  { label: 'Kelola akun & Pengguna', href: '#akun' },
  { label: 'Monitoring Transaksi', href: '#escrow' },
  { label: 'Bantuan', href: '#sistem' },
];

export const adminMetrics: AdminMetric[] = [
  {
    id: 'kemitraan',
    title: 'Permintaan Kemitraan Baru',
    value: '14 Pengajuan',
    icon: 'material-symbols:domain',
    iconClass: 'bg-aqua text-brand',
    glowClass: 'bg-aqua/30',
    pill: { label: '8 Perlu Review Cepat', tone: 'danger', icon: 'material-symbols:priority-high' },
    description: 'Kos & Owner baru menunggu verifikasi dokumen dan legalitas',
  },
  {
    id: 'pengguna',
    title: 'Total Pengguna Aktif',
    value: '12,480 Akun',
    icon: 'material-symbols:groups-outline',
    iconClass: 'bg-mint text-brand-green',
    glowClass: 'bg-mint/60',
    pill: { label: '+18.2% bln ini', tone: 'successSoft', icon: 'material-symbols:trending-up' },
    description: '9,820 Pencari Kos • 2,660 Pemilik/Mitra Kos',
  },
  {
    id: 'transaksi',
    title: 'Volume Transaksi (Escrow)',
    value: 'Rp 4,82 Miliar',
    icon: 'material-symbols:account-balance-wallet-outline',
    iconClass: 'bg-aqua-soft text-sage',
    glowClass: 'bg-mint-bright/40',
    pill: { label: 'Bulan Berjalan', tone: 'info', icon: 'material-symbols:calendar-month-outline' },
    description: 'Fee Platform: Rp 144,6 Jt (3%) • 1,420 transaksi aman',
  },
  {
    id: 'tiket',
    title: 'Kendala Teknis & Tiket',
    value: '3 Tiket Open',
    icon: 'material-symbols:confirmation-number-outline',
    iconClass: 'bg-surface-high text-brand',
    glowClass: 'bg-surface-high',
    pill: { label: '99.98% System Uptime', tone: 'highlight', dot: true },
    description: '1 Server Load Warning • 2 Tiket Refund Escrow',
  },
];

export const partnerApplications: PartnerApplication[] = [
  {
    id: 'griya-asri-2',
    name: 'Kos Griya Asri Harmoni 2',
    photo: '/images/admin/mitra-griya-asri.jpg',
    owner: 'Bambang Sudiro',
    location: 'Senopati, Jaksel',
    rooms: 18,
    status: 'menunggu',
    documents: [
      { label: 'KTP', ok: true },
      { label: 'Sertifikat/PBB', ok: true },
      { label: 'Foto Lengkap', ok: true },
    ],
  },
  {
    id: 'pavilion-menteng',
    name: 'Pavilion Putri Menteng',
    photo: '/images/admin/mitra-pavilion-menteng.jpg',
    owner: 'Ratna Kusuma',
    location: 'Menteng, Jakpus',
    rooms: 24,
    status: 'revisi',
    documents: [
      { label: 'KTP (Valid)', ok: true },
      { label: 'IMB Kos Belum Upload', ok: false },
    ],
  },
  {
    id: 'wisma-pogung',
    name: 'Wisma Mahasiswa Pogung',
    photo: '/images/admin/mitra-wisma-pogung.jpg',
    owner: 'Hendra Wijaya',
    location: 'Sleman, Yogyakarta',
    rooms: 32,
    status: 'menunggu',
    documents: [
      { label: 'Legalitas Lengkap', ok: true },
      { label: 'Survei Virtual Siap', ok: true },
    ],
  },
];

/** Jumlah per status di tab filter (dari desain; total keseluruhan, bukan hanya yang tampil). */
export const partnerCounts = { semua: 14, menunggu: 8, revisi: 3, terverifikasi: 684 } as const;

export const escrowTotal = 842500000;

export const escrowTransactions: EscrowTransaction[] = [
  { id: 'TRX-89211', tenant: 'Sarah Annisa', kos: 'Kos Griya Asri Harmoni', amount: 1850000, method: 'BCA VA', fee: 55500, status: 'ditahan' },
  { id: 'TRX-89210', tenant: 'Rizky Maulana', kos: "Kos D'Garden Tebet", amount: 2400000, method: 'QRIS Mandiri', fee: 72000, status: 'diteruskan' },
  { id: 'TRX-89209', tenant: 'Kevin Sanjaya', kos: 'Kost Executive BSD', amount: 3100000, method: 'Bank Transfer', fee: null, status: 'refund' },
];

export const userBreakdown: UserBreakdown[] = [
  { label: 'Penyewa Aktif', value: '9,820', note: '+84 hari ini', tone: 'green' },
  { label: 'Pemilik Kos Terdaftar', value: '2,660', note: '+12 minggu ini', tone: 'brand' },
  { label: 'Akun Ditangguhkan', value: '4 Akun', note: 'Fraud Flag', tone: 'danger' },
];

export const services: ServiceHealth[] = [
  { name: 'API Gateway', status: 'Normal (42ms)', healthy: true },
  { name: 'Payment Gateway (Midtrans)', status: 'Online (Normal)', healthy: true },
  { name: 'WhatsApp Bot Engine', status: 'Online (99.8%)', healthy: true },
  { name: 'Database Cluster', status: 'Beban 38% (Stabil)', healthy: false },
];

export const tickets: SupportTicket[] = [
  {
    id: '#TK-402',
    priority: 'HIGH',
    title: 'Penyewa gagal verifikasi pembayaran otomatis (BCA VA timeout)',
    status: 'Status: Diinvestigasi Tim IT',
    icon: 'material-symbols:engineering-outline',
  },
  {
    id: '#TK-399',
    priority: 'MEDIUM',
    title: 'Permintaan perubahan nomor rekening payout Owner Kos Melati',
    status: 'Status: Menunggu Approval Admin',
    icon: 'material-symbols:assignment-turned-in-outline',
  },
];
