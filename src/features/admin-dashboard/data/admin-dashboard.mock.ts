import type { NavItem } from '@/shared/components/layout/layout.type';
import type {
  AdminMetric,
  EscrowTransaction,
  ServiceHealth,
  SupportTicket,
} from '@/features/admin-dashboard/types/admin-dashboard.type';

export const adminNav: NavItem[] = [
  { label: 'Manajemen', href: '#kemitraan', active: true },
  { label: 'Kelola akun & Pengguna', href: '#akun' },
  { label: 'Monitoring Transaksi', href: '#escrow' },
  { label: 'Bantuan', href: '#sistem' },
];

export const ticketMetric: AdminMetric = {
  id: 'tiket',
  title: 'Kendala Teknis & Tiket',
  value: '3 Tiket Open',
  icon: 'material-symbols:confirmation-number-outline',
  iconClass: 'bg-surface-high text-brand',
  glowClass: 'bg-surface-high',
  pill: { label: '99.98% System Uptime', tone: 'highlight', dot: true },
  description: '1 Server Load Warning • 2 Tiket Refund Escrow',
};

export const escrowTotal = 842500000;

export const escrowTransactions: EscrowTransaction[] = [
  { id: 'TRX-89211', tenant: 'Sarah Annisa', kos: 'Kos Griya Asri Harmoni', amount: 1850000, method: 'BCA VA', fee: 55500, status: 'ditahan' },
  { id: 'TRX-89210', tenant: 'Rizky Maulana', kos: "Kos D'Garden Tebet", amount: 2400000, method: 'QRIS Mandiri', fee: 72000, status: 'diteruskan' },
  { id: 'TRX-89209', tenant: 'Kevin Sanjaya', kos: 'Kost Executive BSD', amount: 3100000, method: 'Bank Transfer', fee: null, status: 'refund' },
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
