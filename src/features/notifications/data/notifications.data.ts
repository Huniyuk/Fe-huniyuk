import type { NotificationGroup } from '@/features/notifications/types/notification.type';

export const CATEGORY_META: Record<string, { label: string; icon: string; tone: string }> = {
  tagihan_pembayaran: { label: 'Tagihan & Pembayaran', icon: 'material-symbols:receipt-long-outline', tone: 'bg-amber-100 text-amber-700' },
  info_kamar: { label: 'Info Kamar & Fasilitas', icon: 'material-symbols:campaign-outline', tone: 'bg-sky-100 text-sky-700' },
  laporan_keluhan: { label: 'Laporan & Keluhan', icon: 'material-symbols:build-outline', tone: 'bg-brand/10 text-brand' },
  promo_komunitas: { label: 'Promo & Komunitas', icon: 'material-symbols:redeem', tone: 'bg-fuchsia-100 text-fuchsia-700' },
  booking: { label: 'Booking & Sewa', icon: 'material-symbols:event-available-outline', tone: 'bg-teal-100 text-teal-700' },
  properti: { label: 'Akun & Properti', icon: 'material-symbols:apartment', tone: 'bg-slate-100 text-slate-700' },
  penghuni: { label: 'Aktivitas Penghuni', icon: 'material-symbols:groups-outline', tone: 'bg-indigo-100 text-indigo-700' },
  keuangan: { label: 'Keuangan & Pembayaran', icon: 'material-symbols:account-balance-wallet-outline', tone: 'bg-emerald-100 text-emerald-700' },
  verifikasi: { label: 'Verifikasi Sistem', icon: 'material-symbols:verified-user-outline', tone: 'bg-teal-100 text-teal-700' },
  moderasi: { label: 'Moderasi & Laporan', icon: 'material-symbols:shield-outline', tone: 'bg-rose-100 text-rose-700' },
};

export const DEFAULT_CATEGORY = { label: 'Lainnya', icon: 'material-symbols:notifications-outline', tone: 'bg-slate-100 text-slate-700' };

export const BADGE_TONE: Record<string, string> = {
  danger: 'bg-danger-soft text-danger-ink',
  warning: 'bg-amber-100 text-amber-800',
  info: 'bg-sky-100 text-sky-700',
  teal: 'bg-teal-100 text-teal-800',
  success: 'bg-mint-bright/60 text-on-mint',
  purple: 'bg-fuchsia-100 text-fuchsia-700',
  secondary: 'bg-surface-high text-body',
};

export const GROUP_ORDER: NotificationGroup[] = ['today', 'yesterday', 'week', 'older'];

export const GROUP_LABEL: Record<NotificationGroup, string> = {
  today: 'Hari Ini (Terbaru)',
  yesterday: 'Kemarin',
  week: 'Minggu Ini',
  older: 'Lebih Lama',
};
