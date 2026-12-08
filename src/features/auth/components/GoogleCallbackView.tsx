import { useEffect, useRef } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { PATHS } from '@/shared/config/paths';
import { getErrorMessage, getValidationErrors } from '@/shared/utils/error-handler';
import { AuthLayout } from '@/features/auth/components/AuthLayout';
import { useGoogleExchange } from '@/features/auth/hooks/useAuthMutations';
import { dashboardPathFor } from '@/features/auth/utils/role-redirect';

const ERRORS: Record<string, string> = {
  access_denied: 'Login Google dibatalkan. Silakan coba lagi bila ingin masuk dengan Google.',
  missing_code: 'Google tidak mengirim kode login. Silakan ulangi dari halaman masuk.',
  google_failed: 'Login Google gagal diproses server. Silakan coba lagi beberapa saat lagi.',
};

export function GoogleCallbackView() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const exchange = useGoogleExchange();
  const started = useRef(false);
  const code = params.get('code');
  const errorCode = params.get('error');

  useEffect(() => {
    if (started.current || !code || errorCode) return;
    started.current = true;
    exchange.mutate(code, { onSuccess: ({ user }) => navigate(dashboardPathFor(user?.role), { replace: true }) });
  }, [code, errorCode, exchange, navigate]);

  const message = errorCode
    ? (ERRORS[errorCode] ?? `Login Google gagal (${errorCode}).`)
    : !code
      ? ERRORS.missing_code
      : exchange.isError
        ? (getValidationErrors(exchange.error)?.code?.[0] ?? getErrorMessage(exchange.error))
        : null;

  return (
    <AuthLayout>
      <div className="flex flex-col items-center gap-4 py-10 text-center" role="status" aria-live="polite">
        {message ? (
          <>
            <span className="flex size-14 items-center justify-center rounded-full bg-danger-soft text-danger">
              <Icon icon="material-symbols:error-outline" className="size-8" aria-hidden="true" />
            </span>
            <h1 className="text-xl font-extrabold text-ink">Gagal masuk dengan Google</h1>
            <p className="max-w-sm text-sm text-body">{message}</p>
            <Link to={PATHS.login} replace className="rounded-xl bg-[#0F8A7C] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#0B7266]">
              Kembali ke Halaman Masuk
            </Link>
          </>
        ) : (
          <>
            <Icon icon="logos:google-icon" className="size-10" aria-hidden="true" />
            <h1 className="text-xl font-extrabold text-ink">Menghubungkan akun Google…</h1>
            <p className="text-sm text-body">Sebentar, kami sedang menyiapkan sesi HuniYuk Anda.</p>
            <Icon icon="material-symbols:progress-activity" className="size-6 animate-spin text-brand" aria-hidden="true" />
          </>
        )}
      </div>
    </AuthLayout>
  );
}
