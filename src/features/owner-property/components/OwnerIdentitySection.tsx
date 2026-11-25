import { Icon } from '@iconify/react';
import { FormSection } from '@/shared/components/form/FormSection';
import { fieldControl } from '@/shared/components/form/form-styles';
import { cn } from '@/shared/utils/cn';
import { Field } from '@/features/owner-property/components/Field';
import type { SessionUser } from '@/shared/stores/auth.store';

export function OwnerIdentitySection({ user }: { user: SessionUser | null }) {
  return (
    <FormSection
      id="owner-identity"
      step={1}
      icon="material-symbols:badge-outline"
      title="Data Identitas Pemilik Kos (Owner)"
      subtitle="Informasi legal kontak pemilik akun pengelola kos."
      aside={
        <span className="flex items-center gap-1 rounded-full bg-mint-bright/50 px-2.5 py-1 text-2xs font-semibold text-on-mint">
          <Icon icon="material-symbols:sync" className="size-3.5" aria-hidden="true" />
          Tersinkronisasi Akun
        </span>
      }
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="owner-name" label="Nama Lengkap Pemilik" hint="Diambil dari profil akun Anda.">
          <input id="owner-name" readOnly value={user?.name ?? '-'} className={cn(fieldControl, 'cursor-not-allowed opacity-80')} />
        </Field>
        <Field id="owner-email" label="Alamat Email Aktif" hint="Digunakan untuk notifikasi hasil verifikasi.">
          <input id="owner-email" readOnly value={user?.email ?? '-'} className={cn(fieldControl, 'cursor-not-allowed opacity-80')} />
        </Field>
      </div>
    </FormSection>
  );
}
