import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ROLES } from '@/shared/types/role.type';
import { PROFILE_DEFAULTS } from '@/features/account/data/profile.data';
import { adminProfileSchema, type AdminProfileValues } from '@/features/account/schemas/profile.schema';
import { Field, FormActions, SectionHeading } from '@/features/account/components/profile/FormField';
import { inputClass } from '@/features/account/components/profile/field-styles';
import type { ProfileFormProps } from '@/features/account/components/profile/profile-form.type';

export function AdminProfileForm({ initial, onSubmit, onCancel }: ProfileFormProps<AdminProfileValues>) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<AdminProfileValues>({
    resolver: zodResolver(adminProfileSchema),
    defaultValues: { name: initial.name, email: initial.email, phone: PROFILE_DEFAULTS.phone[ROLES.ADMIN], currentPassword: '', newPassword: '', twoFactor: true },
  });

  const submit = handleSubmit(async (values) => {
    await onSubmit(values);
    reset({ ...values, currentPassword: '', newPassword: '' });
  });

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-6">
      <div className="flex flex-col gap-4">
        <SectionHeading icon="material-symbols:badge-outline" title="Data Profil Esensial" />
        <Field id="name" label="Nama Lengkap" error={errors.name?.message}>
          <input id="name" autoComplete="name" aria-invalid={Boolean(errors.name)} className={inputClass} {...register('name')} />
        </Field>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field id="email" label="Email Kantor / Workspace" error={errors.email?.message}>
            <input id="email" type="email" autoComplete="email" aria-invalid={Boolean(errors.email)} className={inputClass} {...register('email')} />
          </Field>
          <Field id="phone" label="Nomor HP / Hotline" error={errors.phone?.message}>
            <input id="phone" type="tel" autoComplete="tel" aria-invalid={Boolean(errors.phone)} className={inputClass} {...register('phone')} />
          </Field>
        </div>
      </div>

      <div className="flex flex-col gap-4 border-t border-line/60 pt-6">
        <SectionHeading icon="material-symbols:lock-reset" title="Ganti Kata Sandi" description="Kosongkan bila tidak ingin mengganti kata sandi." />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field id="currentPassword" label="Password Saat Ini" error={errors.currentPassword?.message}>
            <input id="currentPassword" type="password" autoComplete="current-password" placeholder="••••••••••••" aria-invalid={Boolean(errors.currentPassword)} className={inputClass} {...register('currentPassword')} />
          </Field>
          <Field id="newPassword" label="Password Baru" error={errors.newPassword?.message}>
            <input id="newPassword" type="password" autoComplete="new-password" placeholder="Minimal 16 karakter" aria-invalid={Boolean(errors.newPassword)} className={inputClass} {...register('newPassword')} />
          </Field>
        </div>
      </div>

      <div className="flex flex-col gap-4 border-t border-line/60 pt-6">
        <SectionHeading icon="material-symbols:security" title="Keamanan Akun" />
        <label htmlFor="twoFactor" className="flex cursor-pointer items-start justify-between gap-4 rounded-2xl border border-line bg-surface-low p-4">
          <span className="flex flex-col gap-1">
            <span className="text-sm font-bold text-ink">Autentikasi 2-Faktor (2FA)</span>
            <span className="text-xs leading-5 text-body">
              Wajibkan autentikasi 2 langkah via Google Authenticator atau FIDO Security Key saat login konsol admin.
            </span>
          </span>
          <input id="twoFactor" type="checkbox" role="switch" className="peer sr-only" {...register('twoFactor')} />
          <span
            aria-hidden="true"
            className="relative mt-1 h-6 w-11 shrink-0 rounded-full bg-slate-300 transition peer-checked:bg-brand peer-focus-visible:ring-3 peer-focus-visible:ring-brand/30 after:absolute after:top-0.5 after:left-0.5 after:size-5 after:rounded-full after:bg-white after:shadow after:transition peer-checked:after:translate-x-5"
          />
        </label>
      </div>

      <FormActions onCancel={() => { reset(); onCancel(); }} submitting={isSubmitting} />
    </form>
  );
}
