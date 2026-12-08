import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { tenantProfileSchema, type TenantProfileValues } from '@/features/account/schemas/profile.schema';
import { Field, FormActions } from '@/features/account/components/profile/FormField';
import { inputClass } from '@/features/account/components/profile/field-styles';
import type { ProfileFormProps } from '@/features/account/components/profile/profile-form.type';

export function TenantProfileForm({ initial, onSubmit, onCancel, saving }: ProfileFormProps<TenantProfileValues>) {
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<TenantProfileValues>({
    resolver: zodResolver(tenantProfileSchema),
    values: { name: initial.name, email: initial.email, phone: initial.phone },
    resetOptions: { keepDirtyValues: true },
  });

  return (
    <form
      onSubmit={handleSubmit((v) => onSubmit(v, (f, message) => setError(f as keyof TenantProfileValues, { type: 'server', message })))}
      noValidate className="flex flex-col gap-6">
      <Field id="name" label="Nama Lengkap" aside="Sesuai identitas KTP" error={errors.name?.message}>
        <input id="name" autoComplete="name" aria-invalid={Boolean(errors.name)} className={inputClass} {...register('name')} />
      </Field>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field id="phone" label="Nomor WhatsApp / Telepon" hint="Aktif untuk konfirmasi tagihan & paket kiriman" error={errors.phone?.message}>
          <input id="phone" type="tel" autoComplete="tel" aria-invalid={Boolean(errors.phone)} className={inputClass} {...register('phone')} />
        </Field>
        <Field id="email" label="Email Akun" hint="Digunakan untuk invoice bukti pembayaran" error={errors.email?.message}>
          <input id="email" type="email" autoComplete="email" aria-invalid={Boolean(errors.email)} className={inputClass} {...register('email')} />
        </Field>
      </div>

      <FormActions onCancel={() => { reset(); onCancel(); }} submitting={isSubmitting || Boolean(saving)} />
    </form>
  );
}
