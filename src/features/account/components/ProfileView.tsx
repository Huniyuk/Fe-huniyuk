import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { useAuthStore } from '@/shared/stores/auth.store';
import { ROLES } from '@/shared/types/role.type';
import { PATHS } from '@/shared/config/paths';
import { dashboardPathFor } from '@/features/auth';
import { ResultDialog } from '@/shared/components/feedback/dialogs';
import { AppShell } from '@/features/account/components/AppShell';
import { ProfileHeaderCard } from '@/features/account/components/profile/ProfileHeaderCard';
import { TenantProfileForm } from '@/features/account/components/profile/TenantProfileForm';
import { OwnerProfileForm } from '@/features/account/components/profile/OwnerProfileForm';
import { AdminProfileForm } from '@/features/account/components/profile/AdminProfileForm';
import { PasswordModal } from '@/features/account/components/password/PasswordModal';
import { PROFILE_SUMMARY } from '@/features/account/data/profile.data';
import { useProfileSave } from '@/features/account/hooks/useProfileSave';
import type { ProfileInitial } from '@/features/account/components/profile/profile-form.type';

/** budi.santoso@mail.com → bu•••@mail.com */
const maskEmail = (email: string) => email.replace(/^(.{2})[^@]*(@.*)$/, '$1•••$2');

interface ProfileViewProps {
  /** true saat dibuka lewat /profil/ubah-sandi → modal ubah sandi langsung tampil. */
  passwordOpen?: boolean;
}

export function ProfileView({ passwordOpen = false }: ProfileViewProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const user = useAuthStore((s) => s.user);
  const role = user?.role ?? ROLES.USER;
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const profile = useProfileSave(avatarFile);
  // /profil/ubah-sandi dan /profil adalah halaman berbeda (komponen di-mount ulang),
  // jadi status sukses ganti sandi dibawa lewat location.state.
  const passwordChanged = Boolean((location.state as { passwordChanged?: boolean } | null)?.passwordChanged);

  useEffect(() => {
    document.title = passwordOpen ? 'Ubah Kata Sandi | HuniYuk' : 'Profil Saya | HuniYuk';
  }, [passwordOpen]);

  const initial: ProfileInitial = {
    name: user?.name ?? '',
    email: user?.email ?? '',
    phone: user?.phone ?? '',
    businessName: user?.businessName ?? '',
    bankName: user?.bankName ?? '',
    accountNumber: user?.accountNumber ?? '',
    accountHolder: user?.accountHolder ?? '',
  };
  const home = dashboardPathFor(role);
  const destination = user?.email ? `email ${maskEmail(user.email)}` : 'email akun Anda';
  const formProps = { initial, onSubmit: profile.save, onCancel: () => navigate(home), saving: profile.saving };

  return (
    <AppShell>
      <div className="mx-auto flex max-w-[746px] flex-col gap-6 px-4 py-8 sm:px-6 lg:py-12">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-body">
          <Link to={home} className="hover:text-brand">Dashboard</Link>
          <Icon icon="material-symbols:chevron-right" className="size-4 text-muted" aria-hidden="true" />
          <span aria-current="page" className="font-semibold text-brand">Profil Saya</span>
        </nav>

        <section className="flex flex-col gap-6 rounded-3xl border border-line/50 bg-white p-5 shadow-[0_20px_40px_-20px_rgba(0,104,95,0.25)] sm:p-8">
          <ProfileHeaderCard
            name={initial.name || 'Pengguna'}
            email={initial.email}
            avatarUrl={user?.avatarUrl ?? null}
            summary={PROFILE_SUMMARY[role]}
            onFileChange={setAvatarFile}
          />
          {role === ROLES.OWNER && <OwnerProfileForm {...formProps} />}
          {role === ROLES.ADMIN && <AdminProfileForm {...formProps} />}
          {role === ROLES.USER && <TenantProfileForm {...formProps} />}
        </section>

        {role !== ROLES.ADMIN && (
          <section className="flex flex-col gap-4 rounded-3xl border border-line/50 bg-white p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div className="flex items-center gap-3">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-brand/10 text-brand">
                <Icon icon="material-symbols:shield-lock-outline" className="size-6" aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-base font-bold text-ink">Kata Sandi &amp; Keamanan</h2>
                <p className="text-xs text-body">Ganti kata sandi dengan verifikasi kode OTP ke email akun Anda.</p>
              </div>
            </div>
            <Link to={PATHS.changePassword} className="flex items-center justify-center gap-2 rounded-xl border border-brand px-4 py-2.5 text-sm font-semibold text-brand transition hover:bg-brand/5">
              <Icon icon="material-symbols:lock-reset" className="size-4" aria-hidden="true" />
              Ubah Kata Sandi
            </Link>
          </section>
        )}
      </div>

      {/* OTP hanya untuk ganti sandi dari form profil admin; simpan profil biasa tanpa OTP */}
      <PasswordModal purpose="profile" open={profile.otpOpen} destination={destination} onClose={profile.cancelOtp} onSuccess={profile.onOtpVerified} />

      <PasswordModal
        purpose="password"
        open={passwordOpen}
        destination={destination}
        onClose={() => navigate(PATHS.profile, { replace: true })}
        onSuccess={() => navigate(PATHS.profile, { replace: true, state: { passwordChanged: true } })}
      />

      <ResultDialog
        open={profile.saved}
        onClose={profile.closeSaved}
        variant="saved"
        title="Profil berhasil disimpan!"
        description="Perubahan data profil Anda telah tersimpan dan langsung diterapkan pada akun."
      />
      <ResultDialog
        open={passwordChanged}
        onClose={() => navigate(PATHS.profile, { replace: true, state: null })}
        variant="secured"
        title="Kata sandi berhasil diubah!"
        description="Gunakan kata sandi baru Anda saat masuk berikutnya. Jaga kerahasiaannya, ya."
      />
    </AppShell>
  );
}
