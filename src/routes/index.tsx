import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { FullPageLoader } from '@/shared/components/feedback/FullPageLoader';
import { PATHS } from '@/shared/config/paths';
import { ROLES } from '@/shared/types/role.type';
import { GuestOnly, RequireAuth } from '@/routes/guards';

const LandingPage = lazy(() => import('@/pages/public/LandingPage').then((m) => ({ default: m.LandingPage })));
const LoginPage = lazy(() => import('@/pages/auth/LoginPage').then((m) => ({ default: m.LoginPage })));
const RegisterPage = lazy(() => import('@/pages/auth/RegisterPage').then((m) => ({ default: m.RegisterPage })));
const ForgotPasswordPage = lazy(() => import('@/pages/auth/ForgotPasswordPage').then((m) => ({ default: m.ForgotPasswordPage })));
const VerifyEmailPage = lazy(() => import('@/pages/auth/VerifyEmailPage').then((m) => ({ default: m.VerifyEmailPage })));
const TenantDashboardPage = lazy(() =>
  import('@/pages/user/TenantDashboardPage').then((m) => ({ default: m.TenantDashboardPage })),
);
const TenantBillingPage = lazy(() =>
  import('@/pages/user/TenantBillingPage').then((m) => ({ default: m.TenantBillingPage })),
);
const TenantPaymentHistoryPage = lazy(() =>
  import('@/pages/user/TenantPaymentHistoryPage').then((m) => ({ default: m.TenantPaymentHistoryPage })),
);
const TenantComplaintsPage = lazy(() =>
  import('@/pages/user/TenantComplaintsPage').then((m) => ({ default: m.TenantComplaintsPage })),
);
const TenantCreateComplaintPage = lazy(() =>
  import('@/pages/user/TenantCreateComplaintPage').then((m) => ({ default: m.TenantCreateComplaintPage })),
);
const OwnerDashboardPage = lazy(() =>
  import('@/pages/owner/OwnerDashboardPage').then((m) => ({ default: m.OwnerDashboardPage })),
);
const AdminDashboardPage = lazy(() =>
  import('@/pages/admin/AdminDashboardPage').then((m) => ({ default: m.AdminDashboardPage })),
);
const AboutPage = lazy(() => import('@/pages/public/InfoPages').then((m) => ({ default: m.AboutPage })));
const ContactPage = lazy(() => import('@/pages/public/InfoPages').then((m) => ({ default: m.ContactPage })));
const FaqPage = lazy(() => import('@/pages/public/InfoPages').then((m) => ({ default: m.FaqPage })));
const ProfilePage = lazy(() => import('@/pages/account/AccountPages').then((m) => ({ default: m.ProfilePage })));
const ChangePasswordPage = lazy(() => import('@/pages/account/AccountPages').then((m) => ({ default: m.ChangePasswordPage })));
const NotificationsPage = lazy(() => import('@/pages/account/AccountPages').then((m) => ({ default: m.NotificationsPage })));

const ALL_ROLES = [ROLES.USER, ROLES.OWNER, ROLES.ADMIN];

export function AppRoutes() {
  return (
    <Suspense fallback={<FullPageLoader />}>
      <Routes>
        {/* Publik */}
        <Route path={PATHS.home} element={<LandingPage />} />
        <Route path={PATHS.about} element={<AboutPage />} />
        <Route path={PATHS.contact} element={<ContactPage />} />
        <Route path={PATHS.faq} element={<FaqPage />} />

        {/* Khusus tamu */}
        <Route path={PATHS.login} element={<GuestOnly><LoginPage /></GuestOnly>} />
        <Route path={PATHS.register} element={<GuestOnly><RegisterPage /></GuestOnly>} />
        <Route path={PATHS.forgotPassword} element={<GuestOnly><ForgotPasswordPage /></GuestOnly>} />
        <Route path={PATHS.verifyEmail} element={<GuestOnly><VerifyEmailPage /></GuestOnly>} />

        {/* Butuh login, dibatasi per role */}
        <Route path={PATHS.tenant} element={<RequireAuth roles={[ROLES.USER]}><TenantDashboardPage /></RequireAuth>} />
        {/* Sementara tanpa RequireAuth selama slicing; bungkus kembali dengan <RequireAuth roles={[ROLES.USER]}> sebelum push */}
        <Route path={PATHS.tenantBilling} element={<RequireAuth roles={[ROLES.USER]}><TenantBillingPage /></RequireAuth>} />
        <Route path={PATHS.tenantBillingHistory} element={<RequireAuth roles={[ROLES.USER]}><TenantPaymentHistoryPage /></RequireAuth>} />
        <Route path={PATHS.tenantComplaints} element={<RequireAuth roles={[ROLES.USER]}><TenantComplaintsPage /></RequireAuth>} />
        <Route path={PATHS.tenantComplaintCreate} element={<RequireAuth roles={[ROLES.USER]}><TenantCreateComplaintPage /></RequireAuth>} />
        <Route path={PATHS.owner} element={<RequireAuth roles={[ROLES.OWNER]}><OwnerDashboardPage /></RequireAuth>} />
        <Route path={PATHS.admin} element={<RequireAuth roles={[ROLES.ADMIN]}><AdminDashboardPage /></RequireAuth>} />

        {/* Akun — semua role */}
        <Route path={PATHS.profile} element={<RequireAuth roles={ALL_ROLES}><ProfilePage /></RequireAuth>} />
        <Route path={PATHS.changePassword} element={<RequireAuth roles={ALL_ROLES}><ChangePasswordPage /></RequireAuth>} />
        <Route path={PATHS.notifications} element={<RequireAuth roles={ALL_ROLES}><NotificationsPage /></RequireAuth>} />

        <Route path="*" element={<Navigate to={PATHS.home} replace />} />
      </Routes>
    </Suspense>
  );
}