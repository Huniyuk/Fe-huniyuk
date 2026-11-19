import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { BANKS } from '@/features/account/data/profile.data';
import { ownerProfileSchema, type OwnerProfileValues } from '@/features/account/schemas/profile.schema';
import { Field, FormActions, SectionHeading, SelectChevron } from '@/features/account/components/profile/FormField';
import { inputClass, selectClass } from '@/features/account/components/profile/field-styles';
import type { ProfileFormProps } from '@/features/account/components/profile/profile-form.type';

export function OwnerProfileForm({ initial, onSubmit, onCancel, saving }: ProfileFormProps<OwnerProfileValues>) {
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<OwnerProfileValues>({
    resolver: zodResolver(ownerProfileSchema),
    // `values` = data server; ikut diperbarui saat GET /auth/me berubah tanpa menimpa isian yang sedang diketik.
    values: { ...initial },
    resetOptions: { keepDirtyValues: true },
  });

  return (
    <form
      onSubmit={handleSubmit((v) => onSubmit(v, (f, message) => setError(f as keyof OwnerProfileValues, { type: 'server', message })))}
      noValidate className="flex flex-col gap-6">
      <div className="flex flex-col gap-4">
        <SectionHeading icon="material-symbols:badge-outline" title="Data Utama Pemilik" badge="Data resmi verifikasi kos" />
        <Field id="name" label="Nama Lengkap Pemilik" error={errors.name?.message}>
          <input id="name" autoComplete="name" aria-invalid={Boolean(errors.name)} className={inputClass} {...register('name')} />
        </Field>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field id="phone" label="Nomor WhatsApp Aktif" error={errors.phone?.message}>
            <input id="phone" type="tel" autoComplete="tel" aria-invalid={Boolean(errors.phone)} className={inputClass} {...register('phone')} />
          </Field>
          <Field id="email" label="Email Bisnis" error={errors.email?.message}>
            <input id="email" type="email" autoComplete="email" aria-invalid={Boolean(errors.email)} className={inputClass} {...register('email')} />
          </Field>
        </div>
        <Field id="businessName" label="Nama Usaha / Brand Kos" error={errors.businessName?.message}>
          <input id="businessName" aria-invalid={Boolean(errors.businessName)} className={inputClass} {...register('businessName')} />
        </Field>
      </div>

      <div className="flex flex-col gap-4 rounded-2xl border border-brand/15 bg-surface-low p-5">
        <SectionHeading
          icon="material-symbols:account-balance-outline"
          title="Rekening Pencairan Dana Sewa"
          badge="Terhubung Otomatis"
          description="Rekening tujuan otomatis untuk pencairan pendapatan sewa bulanan penghuni ke rekening bisnis Anda."
        />
        <Field id="bankName" label="Pilihan Bank Pencairan" error={errors.bankName?.message}>
          <div className="relative">
            <select id="bankName" className={selectClass} {...register('bankName')}>
              <option value="">Pilih bank</option>
              {initial.bankName && !BANKS.some((b) => b === initial.bankName) && <option>{initial.bankName}</option>}
              {BANKS.map((b) => (
                <option key={b}>{b}</option>
              ))}
            </select>
            <SelectChevron />
          </div>
        </Field>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field id="accountNumber" label="Nomor Rekening" error={errors.accountNumber?.message}>
            <input id="accountNumber" inputMode="numeric" aria-invalid={Boolean(errors.accountNumber)} className={inputClass} {...register('accountNumber')} />
          </Field>
          <Field id="accountHolder" label="Atas Nama Rekening" error={errors.accountHolder?.message}>
            <input id="accountHolder" aria-invalid={Boolean(errors.accountHolder)} className={inputClass} {...register('accountHolder')} />
          </Field>
        </div>
      </div>

      <FormActions onCancel={() => { reset(); onCancel(); }} submitting={isSubmitting || Boolean(saving)} />
    </form>
  );
}
