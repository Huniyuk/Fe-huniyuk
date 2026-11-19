import { PATHS } from '@/shared/config/paths';
import { ROLES, type Role } from '@/shared/types/role.type';

const DASHBOARD_BY_ROLE: Record<Role, string> = {
  [ROLES.USER]: PATHS.tenant,
  [ROLES.OWNER]: PATHS.owner,
  [ROLES.ADMIN]: PATHS.admin,
};

/** Halaman tujuan setelah login sesuai role. */
export const dashboardPathFor = (role: Role | null | undefined): string =>
  role ? DASHBOARD_BY_ROLE[role] : PATHS.tenant;
