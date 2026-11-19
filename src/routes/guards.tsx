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

/** Halaman yang butuh login. `roles` opsional: batasi untuk role tertentu. */
export function RequireAuth({ roles, children }: { roles?: Role[]; children: ReactNode }) {
  const token = useAuthStore((s) => s.token);
  const user = useAuthStore((s) => s.user);
  const location = useLocation();
  const { isPending, isError } = useCurrentUser();

  if (!token) return <Navigate to={PATHS.login} replace state={{ from: location.pathname } satisfies FromState} />;
  // Data user belum ada di store (mis. respons login tanpa user) → tunggu GET /auth/me.
  if (!user && isPending) return <FullPageLoader />;
  if (!user && isError) return <Navigate to={PATHS.login} replace />;
  if (roles && user?.role && !roles.includes(user.role)) return <Navigate to={dashboardPathFor(user.role)} replace />;
  return children;
}

/**
 * Halaman khusus tamu (masuk/daftar). Begitu user login, komponen ini yang
 * mengarahkan: ke halaman yang tadinya diminta atau ke dashboard sesuai role.
 */
export function GuestOnly({ children }: { children: ReactNode }) {
  const token = useAuthStore((s) => s.token);
  const user = useAuthStore((s) => s.user);
  const location = useLocation();
  const { isPending } = useCurrentUser();

  if (token && !user && isPending) return <FullPageLoader />;
  if (token && user) {
    const from = (location.state as FromState | null)?.from;
    return <Navigate to={from ?? dashboardPathFor(user.role)} replace />;
  }
  return children;
}
