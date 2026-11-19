import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { Button } from '@/shared/components/ui/Button';
import { getValidationErrors, handleFormError } from '@/shared/utils/error-handler';
import { FormField, PasswordInput } from '@/features/auth/components/FormFields';
import { useResetPassword } from '@/features/auth/hooks/usePasswordReset';
import { resetPasswordSchema, type ResetPasswordValues } from '@/features/auth/schemas/forgot-password.schema';

interface ForgotResetStepProps {
  email: string;
  otp: string;
  onDone: () => void;
  /** OTP kedaluwarsa/salah saat disimpan → kembali ke langkah OTP. */
  onOtpInvalid: () => void;
}

export function ForgotResetStep({ email, otp, onDone, onOtpInvalid }: ForgotResetStepProps) {
  const reset = useResetPassword();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<ResetPasswordValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { password: '', password_confirmation: '' },
  });

  const onSubmit = handleSubmit((values) =>
    reset.mutate(
      { email, otp, ...values },
      {
        onSuccess: onDone,
        onError: (error) => {
          const otpError = getValidationErrors(error)?.otp?.[0];
          if (otpError) {
            toast.error(otpError);
            onOtpInvalid();
            return;
          }
          handleFormError(error, setError, ['password', 'password_confirmation']);
        },
      },
    ),
  );

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4" noValidate>
      <FormField id="reset-password" label="Kata Sandi Baru" error={errors.password?.message}>
        <PasswordInput id="reset-password" autoComplete="new-password" placeholder="Minimal 8 karakter" aria-invalid={Boolean(errors.password)} {...register('password')} />
      </FormField>
      <FormField id="reset-password-confirm" label="Konfirmasi Kata Sandi Baru" error={errors.password_confirmation?.message}>
        <PasswordInput
          id="reset-password-confirm"
          autoComplete="new-password"
          placeholder="Ulangi kata sandi baru"
          aria-invalid={Boolean(errors.password_confirmation)}
          {...register('password_confirmation')}
        />
      </FormField>
      <Button type="submit" disabled={reset.isPending}>
        {reset.isPending ? 'Menyimpan…' : 'Simpan Kata Sandi Baru'}
      </Button>
    </form>
  );
}
