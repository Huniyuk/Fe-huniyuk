import { PATHS } from '@/shared/config/paths';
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

function linkFor(key: string, n: NotificationApi, role: Role | null): string | null {
  const owner = role === ROLES.OWNER;
  switch (key) {
    case 'bayar_sekarang':
    case 'lihat_tagihan':
    case 'detail_tagihan':
      return owner ? PATHS.owner : PATHS.tenantBilling;
    case 'detail_tiket':
    case 'hubungi_teknisi':
      return PATHS.tenantComplaints;
    case 'tinjau_laporan':
      return `${PATHS.owner}#laporan`;
  }
  if (n.referensi?.tipe === 'laporan_kerusakan') return owner ? `${PATHS.owner}#laporan` : PATHS.tenantComplaints;
  if (n.referensi?.tipe === 'tagihan_sewa') return owner ? PATHS.owner : PATHS.tenantBilling;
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
  const to = linkFor(key, n, role);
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
