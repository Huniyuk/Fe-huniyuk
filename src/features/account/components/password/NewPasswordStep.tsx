import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Icon } from '@iconify/react';
import { newPasswordSchema, type NewPasswordValues } from '@/features/account/schemas/profile.schema';
import { Field } from '@/features/account/components/profile/FormField';
import { inputClass } from '@/features/account/components/profile/field-styles';

interface NewPasswordStepProps {
  onBack: () => void;
  onDone: () => void;
}

/** Langkah 2: kata sandi baru. Belum ada endpoint ubah sandi di backend → simulasi sukses. */
export function NewPasswordStep({ onBack, onDone }: NewPasswordStepProps) {
  const [visible, setVisible] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<NewPasswordValues>({
    resolver: zodResolver(newPasswordSchema),
    defaultValues: { password: '', password_confirmation: '' },
  });

  const submit = handleSubmit(async () => {
    await new Promise((r) => setTimeout(r, 400));
    onDone();
  });

  const type = visible ? 'text' : 'password';

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-4">
      <Field id="new-password" label="Kata Sandi Baru" hint="Min. 8 karakter, mengandung huruf besar & angka." error={errors.password?.message}>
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
        <button type="submit" disabled={isSubmitting} className="flex items-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:brightness-110 disabled:opacity-60">
          <Icon icon="material-symbols:lock-reset" className="size-4" aria-hidden="true" />
          {isSubmitting ? 'Menyimpan…' : 'Simpan Kata Sandi'}
        </button>
      </div>
    </form>
  );
}
