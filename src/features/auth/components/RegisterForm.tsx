import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/shared/components/ui/Button';
import { Input } from '@/shared/components/ui/Input';
import { PATHS } from '@/shared/config/paths';
import { ROLES } from '@/shared/types/role.type';
import { handleFormError } from '@/shared/utils/error-handler';
import { AuthLayout } from '@/features/auth/components/AuthLayout';
import { AuthHeading, AuthTabs } from '@/features/auth/components/AuthHeader';
import { CheckboxField, FormField, PasswordInput } from '@/features/auth/components/FormFields';
import { RoleSelect } from '@/features/auth/components/RoleSelect';
import { useRegister } from '@/features/auth/hooks/useAuthMutations';
import { registerSchema, type RegisterFormValues } from '@/features/auth/schemas/register.schema';
import type { RegisterPayload } from '@/features/auth/types/auth.type';

const SERVER_FIELDS = ['name', 'email', 'password', 'password_confirmation', 'role'] as const;

const termsLink = 'text-[#0F8A7C] hover:underline';

export function RegisterForm() {
  const navigate = useNavigate();
  const registerUser = useRegister();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { role: ROLES.USER, name: '', email: '', password: '', password_confirmation: '', terms: false },
  });

  const onSubmit = handleSubmit((values) => {
    const payload: RegisterPayload = {
      name: values.name,
      email: values.email,
      password: values.password,
      password_confirmation: values.password_confirmation,
      role: values.role,
    };
    registerUser.mutate(payload, {
      onSuccess: () => {
        navigate(PATHS.verifyEmail, { state: { email: payload.email } });
      },
      onError: (error) => handleFormError(error, setError, SERVER_FIELDS),
    });
  });

  return (
    <AuthLayout>
      <div className="flex flex-col gap-3">
        <AuthTabs />

        <AuthHeading title="Daftar">Buat akun baru untuk mengakses semua fitur HuniYuk.</AuthHeading>

        <form onSubmit={onSubmit} className="flex flex-col gap-2.5" noValidate>
          <RoleSelect registration={register('role')} error={errors.role?.message} />

          <FormField id="reg-name" label="Nama Pengguna" required error={errors.name?.message}>
            <Input
              id="reg-name"
              autoComplete="name"
              placeholder="Masukkan nama pengguna"
              className="py-2.5 text-sm"
              aria-invalid={Boolean(errors.name)}
              {...register('name')}
            />
          </FormField>

          <FormField id="reg-email" label="E-mail" required error={errors.email?.message}>
            <Input
              id="reg-email"
              type="email"
              autoComplete="email"
              placeholder="Masukkan alamat e-mail"
              className="py-2.5 text-sm"
              aria-invalid={Boolean(errors.email)}
              {...register('email')}
            />
          </FormField>

          <FormField id="reg-password" label="Kata Sandi" required error={errors.password?.message}>
            <PasswordInput
              id="reg-password"
              autoComplete="new-password"
              placeholder="Masukkan kata sandi"
              className="py-2.5 text-sm"
              aria-invalid={Boolean(errors.password)}
              {...register('password')}
            />
          </FormField>

          <FormField id="reg-confirm" label="Konfirmasi Kata Sandi" required error={errors.password_confirmation?.message}>
            <PasswordInput
              id="reg-confirm"
              autoComplete="new-password"
              placeholder="Konfirmasi kata sandi"
              className="py-2.5 text-sm"
              aria-invalid={Boolean(errors.password_confirmation)}
              {...register('password_confirmation')}
            />
          </FormField>

          <CheckboxField id="reg-terms" error={errors.terms?.message} {...register('terms')}>
            Saya setuju akan{' '}
            <a href="#" className={termsLink}>
              Syarat dan Ketentuan
            </a>
            ,{' '}
            <a href="#" className={termsLink}>
              Kebijakan Privasi
            </a>{' '}
            dan{' '}
            <a href="#" className={termsLink}>
              Kebijakan Konten
            </a>
          </CheckboxField>

          <Button type="submit" disabled={registerUser.isPending} className="mt-0.5 bg-[#0F8A7C] py-2.5 text-sm hover:bg-[#0B7266]">
            {registerUser.isPending ? 'Memproses…' : 'Selanjutnya'}
          </Button>
        </form>
      </div>
    </AuthLayout>
  );
}