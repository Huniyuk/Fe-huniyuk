import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { FullPageLoader } from '@/shared/components/feedback/FullPageLoader';
import { PageFade } from '@/shared/components/motion/PageFade';
import { PATHS } from '@/shared/config/paths';
import { useRouteTitle } from '@/shared/hooks/useRouteTitle';
import { ROLES } from '@/shared/types/role.type';
import { GuestOnly, RequireAuth } from '@/routes/guards';

const LandingPage = lazy(() => import('@/pages/public/LandingPage').then((m) => ({ default: m.LandingPage })));
const LoginPage = lazy(() => import('@/pages/auth/LoginPage').then((m) => ({ default: m.LoginPage })));
const RegisterPage = lazy(() => import('@/pages/auth/RegisterPage').then((m) => ({ default: m.RegisterPage })));
const ForgotPasswordPage = lazy(() => import('@/pages/auth/ForgotPasswordPage').then((m) => ({ default: m.ForgotPasswordPage })));
const VerifyEmailPage = lazy(() => import('@/pages/auth/VerifyEmailPage').then((m) => ({ default: m.VerifyEmailPage })));
const GoogleCallbackPage = lazy(() => import('@/pages/auth/GoogleCallbackPage').then((m) => ({ default: m.GoogleCallbackPage })));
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
const OwnerReportsPage = lazy(() =>
  import('@/pages/owner/OwnerReportsPage').then((m) => ({ default: m.OwnerReportsPage })),
);
const OwnerRoomsPage = lazy(() => import('@/pages/owner/OwnerRoomsPages').then((m) => ({ default: m.OwnerRoomsPage })));
const OwnerRoomDetailPage = lazy(() => import('@/pages/owner/OwnerRoomsPages').then((m) => ({ default: m.OwnerRoomDetailPage })));
const OwnerPropertyCreatePage = lazy(() => import('@/pages/owner/OwnerPropertyCreatePage').then((m) => ({ default: m.OwnerPropertyCreatePage })));
const OwnerCheckinPage = lazy(() => import('@/pages/owner/OwnerCheckinPage').then((m) => ({ default: m.OwnerCheckinPage })));
const OwnerReservationsPage = lazy(() =>
  import('@/pages/owner/OwnerReservationsPage').then((m) => ({ default: m.OwnerReservationsPage })),
);
const AdminDashboardPage = lazy(() =>
  import('@/pages/admin/AdminDashboardPage').then((m) => ({ default: m.AdminDashboardPage })),
);
const AdminKosPage = lazy(() => import('@/pages/admin/AdminKosPage').then((m) => ({ default: m.AdminKosPage })));
const AdminKosDetailPage = lazy(() => import('@/pages/admin/AdminKosPage').then((m) => ({ default: m.AdminKosDetailPage })));
const AdminUsersPage = lazy(() => import('@/pages/admin/AdminUsersPage').then((m) => ({ default: m.AdminUsersPage })));
const AdminTransactionsPage = lazy(() =>
  import('@/pages/admin/AdminTransactionsPage').then((m) => ({ default: m.AdminTransactionsPage })),
);
const AboutPage = lazy(() => import('@/pages/public/InfoPages').then((m) => ({ default: m.AboutPage })));
const ContactPage = lazy(() => import('@/pages/public/InfoPages').then((m) => ({ default: m.ContactPage })));
const FaqPage = lazy(() => import('@/pages/public/InfoPages').then((m) => ({ default: m.FaqPage })));
const KosDetailPage = lazy(() => import('@/pages/public/KosDetailPage').then((m) => ({ default: m.KosDetailPage })));
import { ProfilePage, ChangePasswordPage, NotificationsPage } from '@/pages/account/AccountPages';

const ALL_ROLES = [ROLES.USER, ROLES.OWNER, ROLES.ADMIN];

export function AppRoutes() {
  const location = useLocation();
  useRouteTitle(location.pathname);
  return (
    <Suspense fallback={<FullPageLoader />}>
      <PageFade>
        <Routes location={location}>
          <Route path={PATHS.home} element={<LandingPage />} />
          <Route path={PATHS.about} element={<AboutPage />} />
          <Route path={PATHS.contact} element={<ContactPage />} />
          <Route path={PATHS.faq} element={<FaqPage />} />
          <Route path={PATHS.kosDetail} element={<KosDetailPage />} />

          <Route path={PATHS.login} element={<GuestOnly><LoginPage /></GuestOnly>} />
          <Route path={PATHS.register} element={<GuestOnly><RegisterPage /></GuestOnly>} />
          <Route path={PATHS.forgotPassword} element={<GuestOnly><ForgotPasswordPage /></GuestOnly>} />
          <Route path={PATHS.verifyEmail} element={<GuestOnly><VerifyEmailPage /></GuestOnly>} />
          <Route path={PATHS.googleCallback} element={<GoogleCallbackPage />} />

          <Route path={PATHS.tenant} element={<RequireAuth roles={[ROLES.USER]}><TenantDashboardPage /></RequireAuth>} />
          <Route path={PATHS.tenantBilling} element={<RequireAuth roles={[ROLES.USER]}><TenantBillingPage /></RequireAuth>} />
          <Route path={PATHS.tenantBillingHistory} element={<RequireAuth roles={[ROLES.USER]}><TenantPaymentHistoryPage /></RequireAuth>} />
          <Route path={PATHS.tenantComplaints} element={<RequireAuth roles={[ROLES.USER]}><TenantComplaintsPage /></RequireAuth>} />
          <Route path={PATHS.tenantComplaintCreate} element={<RequireAuth roles={[ROLES.USER]}><TenantCreateComplaintPage /></RequireAuth>} />
          <Route path={PATHS.owner} element={<RequireAuth roles={[ROLES.OWNER]}><OwnerDashboardPage /></RequireAuth>} />
          <Route path={PATHS.ownerReports} element={<RequireAuth roles={[ROLES.OWNER]}><OwnerReportsPage /></RequireAuth>} />
          <Route path={PATHS.ownerRooms} element={<RequireAuth roles={[ROLES.OWNER]}><OwnerRoomsPage /></RequireAuth>} />
          <Route path={PATHS.ownerRoomDetail} element={<RequireAuth roles={[ROLES.OWNER]}><OwnerRoomDetailPage /></RequireAuth>} />
          <Route path={PATHS.ownerPropertyCreate} element={<RequireAuth roles={[ROLES.OWNER]}><OwnerPropertyCreatePage /></RequireAuth>} />
          <Route path={PATHS.ownerCheckin} element={<RequireAuth roles={[ROLES.OWNER]}><OwnerCheckinPage /></RequireAuth>} />
          <Route path={PATHS.ownerReservations} element={<RequireAuth roles={[ROLES.OWNER]}><OwnerReservationsPage /></RequireAuth>} />
          <Route path={PATHS.admin} element={<RequireAuth roles={[ROLES.ADMIN]}><AdminDashboardPage /></RequireAuth>} />
          <Route path={PATHS.adminKos} element={<RequireAuth roles={[ROLES.ADMIN]}><AdminKosPage /></RequireAuth>} />
          <Route path={PATHS.adminKosDetail} element={<RequireAuth roles={[ROLES.ADMIN]}><AdminKosDetailPage /></RequireAuth>} />
          <Route path={PATHS.adminUsers} element={<RequireAuth roles={[ROLES.ADMIN]}><AdminUsersPage /></RequireAuth>} />
          <Route path={PATHS.adminTransactions} element={<RequireAuth roles={[ROLES.ADMIN]}><AdminTransactionsPage /></RequireAuth>} />

          <Route path={PATHS.profile} element={<RequireAuth roles={ALL_ROLES}><ProfilePage /></RequireAuth>} />
          <Route path={PATHS.changePassword} element={<RequireAuth roles={ALL_ROLES}><ChangePasswordPage /></RequireAuth>} />
          <Route path={PATHS.notifications} element={<RequireAuth roles={ALL_ROLES}><NotificationsPage /></RequireAuth>} />

          <Route path="*" element={<Navigate to={PATHS.home} replace />} />
        </Routes>
      </PageFade>
    </Suspense>
  );
}