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
      <div className="flex flex-col gap-6 py-2">
        <AuthTabs />

        <AuthHeading title="Selamat Datang Kembali!">
          Masuk ke akun HuniYuk untuk kelola pencarian dan booking kos impianmu dengan cepat.
        </AuthHeading>

        {(state.registered || state.passwordReset) && (
          <div role="status" className="rounded-xl border border-teal-200 bg-teal-50 px-4 py-3 text-sm text-teal-800">
            {state.passwordReset
              ? 'Kata sandi berhasil diubah. Silakan masuk dengan kata sandi baru.'
              : 'Akun berhasil dibuat. Silakan masuk.'}
          </div>
        )}

        <form onSubmit={onSubmit} className="flex flex-col gap-5" noValidate>
          <FormField id="login-email" label="Email atau nomor telepon" required error={errors.email?.message}>
            <Input
              id="login-email"
              type="text"
              autoComplete="email"
              placeholder="contoh@email.com atau 0812xxxx"
              className="py-3.5 text-[15px]"
              aria-invalid={Boolean(errors.email)}
              {...register('email')}
            />
          </FormField>

          <FormField
            id="login-password"
            label="Password"
            required
            error={errors.password?.message}
            aside={
              <Link to={PATHS.forgotPassword} className="text-[13px] font-semibold text-[#0F8A7C] hover:underline">
                Lupa kata sandi?
              </Link>
            }
          >
            <PasswordInput
              id="login-password"
              autoComplete="current-password"
              placeholder="Minimal 8 karakter"
              className="py-3.5 text-[15px]"
              aria-invalid={Boolean(errors.password)}
              {...register('password')}
            />
          </FormField>

          <CheckboxField id="login-remember" {...register('remember')}>
            Ingat saya di perangkat ini
          </CheckboxField>

          <Button type="submit" disabled={login.isPending} className="bg-[#0F8A7C] py-3.5 text-[15px] hover:bg-[#0B7266]">
            {login.isPending ? 'Memproses…' : 'Masuk Sekarang'}
          </Button>
        </form>

        <div className="flex items-center gap-3" role="separator">
          <span className="h-px flex-1 bg-slate-200" />
          <span className="text-xs font-semibold tracking-[0.05em] text-slate-400 uppercase">Atau masuk dengan</span>
          <span className="h-px flex-1 bg-slate-200" />
        </div>

        <Button
          type="button"
          variant="secondary"
          disabled
          title="Login Google belum tersedia di backend"
          className="border border-slate-200 bg-white py-3 text-[15px] text-slate-700"
        >
          <Icon icon="logos:google-icon" className="size-4" aria-hidden="true" />
          Masuk dengan Google
        </Button>

        <p className="text-center text-[13px] font-medium text-slate-500">
          Belum punya akun?{' '}
          <Link to={PATHS.register} className="font-bold text-[#0F8A7C] hover:underline">
            Daftar gratis sekarang
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}