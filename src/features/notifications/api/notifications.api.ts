import { http } from '@/shared/config/axios';
import { ROLES, type Role } from '@/shared/types/role.type';
import { toNotification } from '@/features/notifications/api/notifications.mapper';
import type { NotificationApi, NotificationFilters, NotificationPage } from '@/features/notifications/types/notification.type';

const BASE: Record<Role, string> = {
  [ROLES.USER]: '/tenant/notifications',
  [ROLES.OWNER]: '/owner/notifications',
  [ROLES.ADMIN]: '/admin/notifications',
};

export const PER_PAGE = 15;

interface ListResponse {
  unread_total?: number;
  counts_by_category?: Record<string, number>;
  data?: NotificationApi[] | null;
  meta?: { current_page?: number; has_more?: boolean };
}

export const notificationsApi = {
  base: (role: Role) => BASE[role],

  async list(role: Role, filters: NotificationFilters, page: number, signal?: AbortSignal): Promise<NotificationPage> {
    const params = {
      kategori: filters.kategori === 'semua' ? undefined : filters.kategori,
      status: filters.status === 'semua' ? undefined : filters.status,
      rentang_waktu: filters.rentang === 'semua' ? undefined : filters.rentang,
      search: filters.search.trim() || undefined,
      page,
      per_page: PER_PAGE,
    };
    const { data } = await http.get<ListResponse>(BASE[role], { params, signal });
    return {
      items: (Array.isArray(data.data) ? data.data : []).map((n) => toNotification(n, role)),
      unreadTotal: data.unread_total ?? 0,
      counts: data.counts_by_category ?? {},
      page: data.meta?.current_page ?? page,
      hasMore: Boolean(data.meta?.has_more),
    };
  },

  async unreadTotal(role: Role): Promise<number> {
    const { data } = await http.get<{ data?: { unread_total?: number } }>(`${BASE[role]}/summary`);
    return data.data?.unread_total ?? 0;
  },

  async markRead(role: Role, id: string): Promise<void> {
    await http.patch(`${BASE[role]}/${id}/mark-as-read`);
  },

  async markAllRead(role: Role): Promise<void> {
    await http.post(`${BASE[role]}/mark-all-as-read`);
  },

  async remove(role: Role, id: string): Promise<void> {
    await http.delete(`${BASE[role]}/${id}`);
  },
};
