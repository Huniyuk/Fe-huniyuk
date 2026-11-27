import type { HeaderUser } from '@/shared/components/layout/layout.type';
import type { SessionUser } from '@/shared/stores/auth.store';

export function toHeaderUser(user: SessionUser | null, roleBadge?: string): HeaderUser {
  const fullName = user?.name?.trim() || 'Pengguna';
  return {
    fullName,
    firstName: fullName.split(/\s+/)[0] ?? fullName,
    avatarUrl: user?.avatarUrl ?? null,
    roleBadge,
  };
}
