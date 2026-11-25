import { useLocation } from 'react-router-dom';
import { ROLE_NAV } from '@/shared/config/role-nav';
import { useAuthStore } from '@/shared/stores/auth.store';
import { ROLES, type Role } from '@/shared/types/role.type';

const isActive = (href: string, pathname: string, hash: string) => {
  const [path, fragment] = href.split('#');
  if (!href.startsWith('/')) return false;
  if (fragment) return pathname === path && hash === `#${fragment}`;
  return pathname === path || pathname.startsWith(`${path}/`);
};

export function useRoleNav(role?: Role) {
  const userRole = useAuthStore((s) => s.user?.role);
  const { pathname, hash } = useLocation();
  const nav = ROLE_NAV[role ?? userRole ?? ROLES.USER];
  const items = nav.items.map((item) => ({ ...item, active: isActive(item.href, pathname, hash) }));
  return { ...nav, items };
}
