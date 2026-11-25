import type { Role } from '@/shared/types/role.type';
import type { NotificationFilters } from '@/features/notifications/types/notification.type';

export const notificationKeys = {
  all: ['notifications'] as const,
  list: (role: Role, filters: NotificationFilters) => [...notificationKeys.all, role, 'list', filters] as const,
  unread: (role: Role) => [...notificationKeys.all, role, 'unread'] as const,
};
