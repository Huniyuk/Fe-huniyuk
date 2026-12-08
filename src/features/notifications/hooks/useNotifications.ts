import { keepPreviousData, useInfiniteQuery, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useAuthStore } from '@/shared/stores/auth.store';
import { notificationsApi } from '@/features/notifications/api/notifications.api';
import { notificationKeys } from '@/features/notifications/api/notifications.keys';
import type { NotificationFilters } from '@/features/notifications/types/notification.type';

const useRole = () => useAuthStore((s) => s.user?.role ?? null);

export function useUnreadNotifications() {
  const role = useRole();
  const token = useAuthStore((s) => s.token);
  const query = useQuery({
    queryKey: notificationKeys.unread(role ?? 'penghuni_kos'),
    queryFn: () => notificationsApi.unreadTotal(role!),
    enabled: Boolean(token && role),
    refetchInterval: 60_000,
    meta: { silent: true, background: true },
  });
  return query.data ?? 0;
}

export function useNotificationList(filters: NotificationFilters) {
  const role = useRole();
  return useInfiniteQuery({
    queryKey: notificationKeys.list(role ?? 'penghuni_kos', filters),
    queryFn: ({ pageParam, signal }) => notificationsApi.list(role!, filters, pageParam, signal),
    initialPageParam: 1,
    getNextPageParam: (last) => (last.hasMore ? last.page + 1 : undefined),
    enabled: Boolean(role),
    placeholderData: keepPreviousData,
    meta: { background: true },
  });
}

function useNotificationMutation<T>(fn: (role: NonNullable<ReturnType<typeof useRole>>, arg: T) => Promise<void>) {
  const role = useRole();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (arg: T) => fn(role!, arg),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: notificationKeys.all }),
  });
}

export const useMarkNotificationRead = () => useNotificationMutation<string>((role, id) => notificationsApi.markRead(role, id));
export const useMarkAllNotificationsRead = () => useNotificationMutation<void>((role) => notificationsApi.markAllRead(role));
export const useDeleteNotification = () => useNotificationMutation<string>((role, id) => notificationsApi.remove(role, id));
