import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { FullPageLoader } from '@/shared/components/feedback/FullPageLoader';
import { PATHS } from '@/shared/config/paths';
import { ROLES } from '@/shared/types/role.type';
import { GuestOnly, RequireAuth } from '@/routes/guards';

// Code-splitting per halaman: tiap halaman dimuat saat dibuka saja.
const LandingPage = lazy(() => import('@/pages/public/LandingPage').then((m) => ({ default: m.LandingPage })));
const LoginPage = lazy(() => import('@/pages/auth/LoginPage').then((m) => ({ default: m.LoginPage })));
const RegisterPage = lazy(() => import('@/pages/auth/RegisterPage').then((m) => ({ default: m.RegisterPage })));
const VerifyEmailPage = lazy(() => import('@/pages/auth/VerifyEmailPage').then((m) => ({ default: m.VerifyEmailPage })));
const TenantDashboardPage = lazy(() =>
  import('@/pages/user/TenantDashboardPage').then((m) => ({ default: m.TenantDashboardPage })),
);
const OwnerDashboardPage = lazy(() =>
  import('@/pages/owner/OwnerDashboardPage').then((m) => ({ default: m.OwnerDashboardPage })),
);
const AdminDashboardPage = lazy(() =>
  import('@/pages/admin/AdminDashboardPage').then((m) => ({ default: m.AdminDashboardPage })),
);

export function AppRoutes() {
  return (
    <Suspense fallback={<FullPageLoader />}>
      <Routes>
        {/* Publik */}
        <Route path={PATHS.home} element={<LandingPage />} />

        {/* Khusus tamu */}
        <Route path={PATHS.login} element={<GuestOnly><LoginPage /></GuestOnly>} />
        <Route path={PATHS.register} element={<GuestOnly><RegisterPage /></GuestOnly>} />
        {/* UI verifikasi OTP — backend belum punya endpoint-nya, jadi belum masuk alur daftar. */}
        <Route path={PATHS.verifyEmail} element={<GuestOnly><VerifyEmailPage /></GuestOnly>} />

        {/* Butuh login, dibatasi per role */}
        <Route path={PATHS.tenant} element={<RequireAuth roles={[ROLES.USER]}><TenantDashboardPage /></RequireAuth>} />
        <Route path={PATHS.owner} element={<RequireAuth roles={[ROLES.OWNER]}><OwnerDashboardPage /></RequireAuth>} />
        <Route path={PATHS.admin} element={<RequireAuth roles={[ROLES.ADMIN]}><AdminDashboardPage /></RequireAuth>} />

        <Route path="*" element={<Navigate to={PATHS.home} replace />} />
      </Routes>
    </Suspense>
  );
}
