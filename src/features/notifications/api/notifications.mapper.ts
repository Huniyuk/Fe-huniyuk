import { adminKosDetailPath, PATHS } from '@/shared/config/paths';
import { ROLES, type Role } from '@/shared/types/role.type';
import { BADGE_TONE, CATEGORY_META, DEFAULT_CATEGORY } from '@/features/notifications/data/notifications.data';
import type { AppNotification, NotificationAction, NotificationActionApi, NotificationApi, NotificationGroup } from '@/features/notifications/types/notification.type';

function toGroup(periode: string | null): NotificationGroup {
  const p = (periode ?? '').toUpperCase();
  if (p.startsWith('HARI INI')) return 'today';
  if (p.startsWith('KEMARIN')) return 'yesterday';
  if (p.startsWith('MINGGU')) return 'week';
  return 'older';
}

const tagihanIdFrom = (n: NotificationApi, url?: string | null) =>
  (n.referensi?.tipe === 'tagihan_sewa' ? n.referensi.id : null) ?? url?.match(/\/(?:tagihan|invoices)\/([^/]+)/)?.[1] ?? null;

function linkFor(key: string, a: NotificationActionApi, n: NotificationApi, role: Role | null): string | null {
  const owner = role === ROLES.OWNER;
  const admin = role === ROLES.ADMIN;
  const label = (a.label ?? '').toLowerCase();

  switch (key) {
    case 'bayar_sekarang':
      if (admin) return PATHS.adminTransactions;
      return owner ? PATHS.owner : PATHS.tenantBilling;
    case 'lihat_tagihan':
    case 'detail_tagihan':
    case 'lihat_riwayat':
      if (admin) return PATHS.adminTransactions;
      if (owner) return PATHS.owner;
      if (key === 'lihat_riwayat' || n.badge?.warna === 'success' || /riwayat|lunas|rincian/.test(label)) {
        return PATHS.tenantBillingHistory;
      }
      return PATHS.tenantBilling;
    case 'lihat_reservasi':
    case 'detail_reservasi':
    case 'tinjau_reservasi':
      if (admin) return PATHS.adminTransactions;
      if (owner) return PATHS.ownerReservations;
      return n.badge?.warna === 'danger' ? PATHS.home : PATHS.tenant;
    case 'detail_tiket':
    case 'hubungi_teknisi':
      if (admin) return null;
      return owner ? PATHS.ownerReports : PATHS.tenantComplaints;
    case 'tinjau_laporan':
      if (admin) return null;
      return owner ? PATHS.ownerReports : PATHS.tenantComplaints;
  }

  if (n.referensi?.tipe === 'laporan_kerusakan') {
    if (admin) return null;
    return owner ? PATHS.ownerReports : PATHS.tenantComplaints;
  }
  if (n.referensi?.tipe === 'reservasi' || n.referensi?.tipe === 'booking' || /reservasi/.test(label)) {
    if (admin) return PATHS.adminTransactions;
    if (owner) return PATHS.ownerReservations;
    return n.badge?.warna === 'danger' ? PATHS.home : PATHS.tenant;
  }
  if (n.referensi?.tipe === 'kost') {
    if (admin) return n.referensi.id ? adminKosDetailPath(n.referensi.id) : PATHS.adminKos;
    if (owner) return PATHS.ownerRooms;
  }
  if (n.referensi?.tipe === 'tagihan_sewa') {
    if (admin) return PATHS.adminTransactions;
    return owner ? PATHS.owner : PATHS.tenantBilling;
  }
  return null;
}

function toAction(a: NotificationActionApi, n: NotificationApi, role: Role | null): NotificationAction | null {
  const key = a.action_key ?? '';
  const label = a.label?.trim() || 'Lihat Detail';
  if (key === 'saya_mengerti') return { kind: 'ack', label };
  if (key === 'unduh_kuitansi') {
    const tagihanId = tagihanIdFrom(n, a.url);
    return tagihanId ? { kind: 'download', label, note: a.extra_info ?? undefined, tagihanId } : null;
  }
  const to = linkFor(key, a, n, role);
  if (to) return { kind: 'link', label, to, primary: a.tipe === 'primary', icon: key === 'bayar_sekarang' ? 'material-symbols:payments-outline' : undefined };
  return a.url ? null : { kind: 'ack', label };
}

export function toNotification(n: NotificationApi, role: Role | null): AppNotification {
  const category = n.kategori?.value ?? 'lainnya';
  const actions = (n.actions ?? []).map((a) => toAction(a, n, role)).filter((a): a is NotificationAction => a !== null);
  return {
    id: String(n.id),
    category,
    categoryLabel: n.kategori?.label ?? CATEGORY_META[category]?.label ?? DEFAULT_CATEGORY.label,
    group: toGroup(n.periode_grup),
    tag: n.badge?.label ?? n.kategori?.label ?? 'Info',
    tagTone: BADGE_TONE[n.badge?.warna ?? ''] ?? (CATEGORY_META[category] ?? DEFAULT_CATEGORY).tone,
    title: n.judul,
    time: n.waktu_lalu ?? '',
    body: n.pesan,
    highlight: n.referensi?.nomor ?? undefined,
    footnote: n.pengirim_nama ? `Dari ${n.pengirim_nama}` : undefined,
    read: Boolean(n.is_read),
    actions,
  };
}
