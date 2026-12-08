import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { tenantProfileSchema, type TenantProfileValues } from '@/features/account/schemas/profile.schema';
import { Field, FormActions, SectionHeading } from '@/features/account/components/profile/FormField';
import { BankSelect } from '@/features/account/components/profile/BankSelect';
import { inputClass } from '@/features/account/components/profile/field-styles';
import type { ProfileFormProps } from '@/features/account/components/profile/profile-form.type';

export function TenantProfileForm({ initial, onSubmit, onCancel, saving }: ProfileFormProps<TenantProfileValues>) {
  const {
    register,
    control,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<TenantProfileValues>({
    resolver: zodResolver(tenantProfileSchema),
    values: { name: initial.name, email: initial.email, phone: initial.phone, bankName: initial.bankName, accountNumber: initial.accountNumber },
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

      <div className="flex flex-col gap-4 border-t border-line/60 pt-6">
        <SectionHeading
          icon="material-symbols:account-balance-outline"
          title="Rekening Pengembalian Deposit"
          description="Rekening tujuan otomatis untuk pengembalian dana jaminan/deposit saat masa sewa Anda berakhir."
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field id="bankName" label="Nama Bank" error={errors.bankName?.message}>
            <BankSelect control={control} name="bankName" current={initial.bankName} invalid={Boolean(errors.bankName)} />
          </Field>
          <Field id="accountNumber" label="Nomor Rekening" error={errors.accountNumber?.message}>
            <input id="accountNumber" inputMode="numeric" aria-invalid={Boolean(errors.accountNumber)} className={inputClass} {...register('accountNumber')} />
          </Field>
        </div>
      </div>

      <FormActions onCancel={() => { reset(); onCancel(); }} submitting={isSubmitting || Boolean(saving)} />
    </form>
  );
}
