import type { ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { FullPageLoader } from '@/shared/components/feedback/FullPageLoader';
import { PATHS } from '@/shared/config/paths';
import { useAuthStore } from '@/shared/stores/auth.store';
import type { Role } from '@/shared/types/role.type';
import { dashboardPathFor, useCurrentUser } from '@/features/auth';

interface FromState {
  from?: string;
}

export function RequireAuth({ roles, children }: { roles?: Role[]; children: ReactNode }) {
  const token = useAuthStore((s) => s.token);
  const user = useAuthStore((s) => s.user);
  const endedByLogout = useAuthStore((s) => s.endedByLogout);
  const location = useLocation();
  const { isPending, isError } = useCurrentUser();

  if (!token) return <Navigate to={PATHS.login} replace state={endedByLogout ? undefined : ({ from: location.pathname } satisfies FromState)} />;
  if (!user && isPending) return <FullPageLoader />;
  if (!user && isError) return <Navigate to={PATHS.login} replace />;
  if (roles && user?.role && !roles.includes(user.role)) return <Navigate to={dashboardPathFor(user.role)} replace />;
  return children;
}

export function GuestOnly({ children }: { children: ReactNode }) {
  const token = useAuthStore((s) => s.token);
  const user = useAuthStore((s) => s.user);
  const location = useLocation();
  const { isPending } = useCurrentUser();

  if (token && !user && isPending) return <FullPageLoader />;
  if (token && user) {
    const from = (location.state as FromState | null)?.from;
    const home = dashboardPathFor(user.role);
    const sameRoleArea = Boolean(from && from.startsWith(home));
    return <Navigate to={sameRoleArea ? from! : home} replace />;
  }
  return children;
}
