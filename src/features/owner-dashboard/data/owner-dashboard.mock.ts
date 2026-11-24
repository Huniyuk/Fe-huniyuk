import type { FooterLink, HeaderUser, NavItem } from '@/shared/components/layout/layout.type';
import type { Movement } from '@/features/owner-dashboard/types/owner-dashboard.type';

export const demoOwner: HeaderUser = {
  fullName: 'Satriya kumara R R',
  firstName: 'Satriya',
  avatarUrl: '/images/avatar-satriya.png',
  roleBadge: 'Owner',
};

export const ownerNav: NavItem[] = [
  { label: 'Properti', href: '#properti', active: true },
  { label: 'Operasional & Tamu', href: '#operasional' },
  { label: 'Laporan Kerusakan', href: '#laporan' },
  { label: 'Reservasi', href: '#properti' },
];

export const ownerFooterLinks: FooterLink[] = [
  { label: 'Kebijakan Hunian', href: '#' },
  { label: 'Pusat Bantuan', href: '#' },
  { label: 'Kontak Darurat Kos', href: '#' },
];

export const movements: Movement[] = [
  {
    id: 'in-105',
    tag: { label: 'Check-in Hari Ini', tone: 'success', icon: 'material-symbols:login' },
    time: 'pk 14:00 WIB',
    timeEmphasis: true,
    name: 'Rizky Maulana',
    room: 'Kamar 105 • Tipe Deluxe',
    chip: { label: 'Kunci & Kartu Akses Siap', tone: 'successSoft', icon: 'material-symbols:key-outline' },
    actions: [
      { label: 'Verifikasi Check-in', variant: 'green', icon: 'material-symbols:check' },
      { label: 'Kirim Kode Pintu', variant: 'secondary', icon: 'material-symbols:pin-outline' },
    ],
  },
  {
    id: 'out-202',
    tag: { label: 'Check-out Besok', tone: 'sage', icon: 'material-symbols:logout' },
    time: 'Kamis, 19 Juni 2025 • 11:00 WIB',
    name: 'Nadia Safitri',
    room: 'Kamar 202 • Tipe Standard',
    chip: { label: 'Deposit Rp 500.000', tone: 'neutral', icon: 'material-symbols:savings-outline' },
    footerNote: { icon: 'material-symbols:assignment-turned-in-outline', label: 'Inspeksi Kamar Dijadwalkan' },
    actions: [{ label: 'Formulir Cek Inventaris', variant: 'sage', icon: 'material-symbols:inventory-2-outline' }],
  },
  {
    id: 'in-304',
    tag: { label: 'Check-in Selesai', tone: 'aqua', icon: 'material-symbols:check-circle-outline' },
    time: 'Kemarin, 10:15 WIB',
    name: 'Anindya Putri',
    room: 'Kamar 304 • Tipe Superior',
    note: 'Kontrak Sewa 6 Bulan Aktif',
    footerNote: { icon: 'material-symbols:verified-user-outline', label: 'KTP & Deposit Terverifikasi' },
    status: 'Status: Aktif Menghuni',
    done: true,
  },
];
