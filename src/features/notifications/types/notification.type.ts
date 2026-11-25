export type NotificationGroup = 'today' | 'yesterday' | 'week' | 'older';

export type NotificationStatusFilter = 'semua' | 'belum_dibaca' | 'sudah_dibaca';

export type NotificationRangeFilter = 'hari_ini' | '7_hari' | '30_hari' | 'semua';

export type NotificationAction =
  | { kind: 'link'; label: string; to: string; primary?: boolean; icon?: string }
  | { kind: 'ack'; label: string }
  | { kind: 'download'; label: string; note?: string; tagihanId: string };

export interface AppNotification {
  id: string;
  category: string;
  categoryLabel: string;
  group: NotificationGroup;
  tag: string;
  tagTone: string;
  title: string;
  time: string;
  body: string;
  highlight?: string;
  footnote?: string;
  read: boolean;
  actions: NotificationAction[];
}

export interface NotificationFilters {
  kategori: string;
  status: NotificationStatusFilter;
  rentang: NotificationRangeFilter;
  search: string;
}

export interface NotificationPage {
  items: AppNotification[];
  unreadTotal: number;
  counts: Record<string, number>;
  page: number;
  hasMore: boolean;
}

export interface NotificationActionApi {
  label?: string | null;
  tipe?: string | null;
  action_key?: string | null;
  url?: string | null;
  extra_info?: string | null;
}

export interface NotificationApi {
  id: string;
  kategori: { value: string; label: string } | null;
  badge: { tipe: string | null; label: string | null; warna: string | null } | null;
  judul: string;
  pesan: string;
  is_read: boolean;
  waktu_lalu: string | null;
  periode_grup: string | null;
  pengirim_nama: string | null;
  referensi: { tipe: string | null; id: string | null; nomor: string | null } | null;
  actions: NotificationActionApi[] | null;
  created_at: string | null;
}
