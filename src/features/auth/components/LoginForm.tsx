import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, useLocation } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { Button } from '@/shared/components/ui/Button';
import { Input } from '@/shared/components/ui/Input';
import { PATHS } from '@/shared/config/paths';
import { handleFormError } from '@/shared/utils/error-handler';
import { AuthLayout } from '@/features/auth/components/AuthLayout';
import { AuthHeading, AuthTabs } from '@/features/auth/components/AuthHeader';
import { CheckboxField, FormField, PasswordInput } from '@/features/auth/components/FormFields';
import { useLogin } from '@/features/auth/hooks/useAuthMutations';
import { loginSchema, type LoginFormValues } from '@/features/auth/schemas/login.schema';

interface LoginLocationState {
  registered?: boolean;
  passwordReset?: boolean;
  email?: string;
}

export function LoginForm() {
  const location = useLocation();
  const state = (location.state ?? {}) as LoginLocationState;
  const login = useLogin();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: state.email ?? '', password: '', remember: true },
  });

  const onSubmit = handleSubmit(({ email, password }) =>
    login.mutate({ email, password }, { onError: (error) => handleFormError(error, setError, ['email', 'password']) }),
  );

  return (
    <AuthLayout>
      <div className="flex flex-col gap-6 py-4">
        <AuthTabs />

        <AuthHeading title="Selamat Datang Kembali!">
          Masuk ke akun KosPedia untuk kelola pencarian dan booking kos impianmu dengan cepat.
        </AuthHeading>

        {(state.registered || state.passwordReset) && (
          <div role="status" className="rounded-xl border border-teal-200 bg-teal-50 px-4 py-3 text-sm text-teal-800">
            {state.passwordReset ? 'Kata sandi berhasil diubah. Silakan masuk dengan kata sandi baru.' : 'Akun berhasil dibuat. Silakan masuk.'}
          </div>
        )}

        <form onSubmit={onSubmit} className="flex flex-col gap-4" noValidate>
          <FormField id="login-email" label="Email" error={errors.email?.message}>
            <Input
              id="login-email"
              type="email"
              autoComplete="email"
              placeholder="contoh@email.com"
              aria-invalid={Boolean(errors.email)}
              {...register('email')}
            />
          </FormField>

          <FormField
            id="login-password"
            label="Kata Sandi"
            error={errors.password?.message}
            aside={
              <Link to={PATHS.forgotPassword} className="text-xs font-semibold text-teal-600 hover:underline">
                Lupa kata sandi?
              </Link>
            }
          >
            <PasswordInput
              id="login-password"
              autoComplete="current-password"
              placeholder="Minimal 8 karakter"
              aria-invalid={Boolean(errors.password)}
              {...register('password')}
            />
          </FormField>

          <CheckboxField id="login-remember" {...register('remember')}>
            Ingat saya di perangkat ini
          </CheckboxField>

          <Button type="submit" disabled={login.isPending}>
            {login.isPending ? 'Memproses…' : 'Masuk Sekarang'}
          </Button>
        </form>

        <div className="flex items-center gap-3" role="separator">
          <span className="h-px flex-1 bg-slate-200" />
          <span className="text-xs font-semibold tracking-[0.05em] text-slate-400 uppercase">Atau masuk dengan</span>
          <span className="h-px flex-1 bg-slate-200" />
        </div>

        <Button type="button" variant="secondary" disabled title="Login Google belum tersedia di backend" className="py-[11px]">
          <Icon icon="logos:google-icon" className="size-4" aria-hidden="true" />
          Masuk dengan Google
        </Button>

        <p className="text-center text-xs font-medium text-slate-500">
          Belum punya akun?{' '}
          <Link to={PATHS.register} className="font-bold text-teal-700 hover:underline">
            Daftar gratis sekarang
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}
