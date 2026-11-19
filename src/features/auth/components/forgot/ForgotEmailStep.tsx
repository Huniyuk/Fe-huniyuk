import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/shared/components/ui/Button';
import { Input } from '@/shared/components/ui/Input';
import { handleFormError } from '@/shared/utils/error-handler';
import { FormField } from '@/features/auth/components/FormFields';
import { useForgotPassword } from '@/features/auth/hooks/usePasswordReset';
import { forgotEmailSchema, type ForgotEmailValues } from '@/features/auth/schemas/forgot-password.schema';

interface ForgotEmailStepProps {
  defaultEmail: string;
  onSent: (email: string) => void;
}

export function ForgotEmailStep({ defaultEmail, onSent }: ForgotEmailStepProps) {
  const forgot = useForgotPassword();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<ForgotEmailValues>({ resolver: zodResolver(forgotEmailSchema), defaultValues: { email: defaultEmail } });

  const onSubmit = handleSubmit(({ email }) =>
    forgot.mutate(email, {
      onSuccess: () => onSent(email),
      onError: (error) => handleFormError(error, setError, ['email']),
    }),
  );

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4" noValidate>
      <FormField id="forgot-email" label="Email Akun" error={errors.email?.message}>
        <Input id="forgot-email" type="email" autoComplete="email" placeholder="contoh@email.com" aria-invalid={Boolean(errors.email)} {...register('email')} />
      </FormField>
      <Button type="submit" disabled={forgot.isPending}>
        {forgot.isPending ? 'Mengirim kode…' : 'Kirim Kode Verifikasi'}
      </Button>
    </form>
  );
}
