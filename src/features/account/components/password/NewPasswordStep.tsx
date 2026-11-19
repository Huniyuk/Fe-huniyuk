import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Icon } from '@iconify/react';
import { toast } from 'sonner';
import { handleFormError } from '@/shared/utils/error-handler';
import { newPasswordSchema, type NewPasswordValues } from '@/features/account/schemas/profile.schema';
import { Field } from '@/features/account/components/profile/FormField';
import { inputClass } from '@/features/account/components/profile/field-styles';
import { useChangePassword } from '@/features/account/hooks/useAccountMutations';
import { isOtpRequired } from '@/features/account/utils/profile-errors';

interface NewPasswordStepProps {
  onBack: () => void;
  onDone: () => void;
  /** Sesi OTP kedaluwarsa → kembali ke langkah OTP. */
  onOtpExpired: () => void;
}

/** Langkah 2: PUT /auth/change-password (setelah OTP terverifikasi). */
export function NewPasswordStep({ onBack, onDone, onOtpExpired }: NewPasswordStepProps) {
  const [visible, setVisible] = useState(false);
  const change = useChangePassword();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<NewPasswordValues>({
    resolver: zodResolver(newPasswordSchema),
    defaultValues: { current_password: '', password: '', password_confirmation: '' },
  });

  const submit = handleSubmit((values) =>
    change.mutate(values, {
      onSuccess: onDone,
      onError: (error) => {
        if (isOtpRequired(error)) {
          toast.error('Sesi verifikasi berakhir. Masukkan kode OTP baru.');
          onOtpExpired();
          return;
        }
        handleFormError(error, setError, ['current_password', 'password', 'password_confirmation']);
      },
    }),
  );

  const type = visible ? 'text' : 'password';

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-4">
      <Field id="current-password" label="Kata Sandi Saat Ini" error={errors.current_password?.message}>
        <input id="current-password" type={type} autoComplete="current-password" aria-invalid={Boolean(errors.current_password)} className={inputClass} {...register('current_password')} />
      </Field>
      <Field id="new-password" label="Kata Sandi Baru" hint="Minimal 8 karakter." error={errors.password?.message}>
        <div className="relative">
          <input id="new-password" type={type} autoComplete="new-password" aria-invalid={Boolean(errors.password)} className={`${inputClass} pr-11`} {...register('password')} />
          <button
            type="button"
            onClick={() => setVisible((v) => !v)}
            aria-label={visible ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
            className="absolute top-1/2 right-3 -translate-y-1/2 text-muted hover:text-ink"
          >
            <Icon icon={visible ? 'material-symbols:visibility-off-outline' : 'material-symbols:visibility-outline'} className="size-5" aria-hidden="true" />
          </button>
        </div>
      </Field>
      <Field id="confirm-password" label="Konfirmasi Kata Sandi Baru" error={errors.password_confirmation?.message}>
        <input id="confirm-password" type={type} autoComplete="new-password" aria-invalid={Boolean(errors.password_confirmation)} className={inputClass} {...register('password_confirmation')} />
      </Field>

      <div className="flex justify-end gap-3 border-t border-line/60 pt-4">
        <button type="button" onClick={onBack} className="rounded-xl border border-line px-5 py-2.5 text-sm font-semibold text-ink hover:bg-surface-low">
          Kembali
        </button>
        <button type="submit" disabled={change.isPending} className="flex items-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:brightness-110 disabled:opacity-60">
          <Icon icon="material-symbols:lock-reset" className="size-4" aria-hidden="true" />
          {change.isPending ? 'Menyimpan…' : 'Simpan Kata Sandi'}
        </button>
      </div>
    </form>
  );
}
