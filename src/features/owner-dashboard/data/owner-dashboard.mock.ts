// Data contoh Dashboard Pemilik (dari desain Figma). Backend belum punya endpoint
// properti/kamar/laporan; ganti dengan hook TanStack Query saat tersedia.
import type { FooterLink, HeaderUser, NavItem } from '@/shared/components/layout/layout.type';
import type { Incident, Movement, OwnerStat } from '@/features/owner-dashboard/types/owner-dashboard.type';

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

export const ownerStats: OwnerStat[] = [
  {
    id: 'kapasitas',
    icon: 'material-symbols:domain',
    tone: 'teal',
    badge: { label: 'Semua Gedung', tone: 'info' },
    label: 'Kapasitas Properti',
    value: '48 Kamar',
    note: 'Di 2 Gedung / 3 Lantai',
    noteIcon: 'material-symbols:stacks-outline',
    footer: { type: 'tag', label: 'Status: Terdaftar Penuh' },
  },
  {
    id: 'tersedia',
    icon: 'material-symbols:door-open-outline',
    tone: 'mintSoft',
    badge: { label: '12.5% Siap Sewa', tone: 'success' },
    label: 'Unit Siap Huni',
    value: '6 Kosong',
    valueClass: 'text-brand-green',
    note: 'Siap ditempati penghuni baru',
    footer: { type: 'link', label: 'Lihat Slot Kamar', href: '#' },
  },
  {
    id: 'terisi',
    icon: 'material-symbols:hotel-outline',
    tone: 'teal',
    badge: { label: '87.5% Okupansi', tone: 'solid', },
    label: 'Tingkat Keterisian',
    value: '42 Kamar',
    valueClass: 'text-brand',
    note: 'Total kamar tersewa aktif',
    footer: { type: 'progress', percent: 87.5, left: 'Okupansi Tinggi', right: 'Target Tercapai' },
  },
  {
    id: 'reservasi',
    icon: 'material-symbols:pending-actions',
    tone: 'danger',
    badge: { label: 'Perlu Respon Segera', tone: 'critical', dot: true },
    label: 'Reservasi Online',
    value: '3 Pengajuan Baru',
    note: 'Calon penghuni menunggu verifikasi',
    footer: { type: 'button', label: 'Tinjau Booking', href: '#' },
  },
];

export const incidents: Incident[] = [
  {
    id: 'kp-204',
    icon: 'material-symbols:mode-fan-outline',
    iconClass: 'bg-surface-highest text-brand',
    room: 'Kamar 204 (Lt. 2)',
    tenant: 'Sarah Annisa',
    title: 'AC Kamar Kurang Dingin & Menetes',
    time: '1 jam yang lalu',
    status: { label: 'Sedang Ditangani (Teknisi pk 14:00)', tone: 'sage', dot: true },
    actions: [
      { label: 'Hubungi Teknisi', variant: 'secondary' },
      { label: 'Detail Tiket', variant: 'secondary' },
    ],
  },
  {
    id: 'kp-108',
    icon: 'material-symbols:water-damage-outline',
    iconClass: 'bg-danger-soft/60 text-danger',
    room: 'Kamar 108 (Lt. 1)',
    tenant: 'Dimas Prasetyo',
    title: 'Kran Air Wastafel Kamar Mandi Bocor',
    time: '3 jam yang lalu',
    status: { label: 'Menunggu Konfirmasi Owner', tone: 'danger', icon: 'material-symbols:priority-high' },
    actions: [
      { label: 'Tugaskan Tukang', variant: 'primary', intent: 'assign' },
      { label: 'Tolak', variant: 'danger', intent: 'reject' },
    ],
  },
  {
    id: 'kp-312',
    icon: 'material-symbols:lightbulb-outline',
    iconClass: 'bg-mint-bright/50 text-brand-green',
    room: 'Kamar 312 (Lt. 3)',
    tenant: 'Kevin Sanjaya',
    title: 'Lampu Plafon Kamar Mati',
    time: 'Kemarin, 16:30 WIB',
    status: { label: 'Selesai Diperbaiki', tone: 'success', icon: 'material-symbols:check-circle' },
    footnote: 'Teknisi: Pak Joko',
    done: true,
  },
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
