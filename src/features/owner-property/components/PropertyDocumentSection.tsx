import { useState } from 'react';
import { Icon } from '@iconify/react';
import { useFormContext, useWatch } from 'react-hook-form';
import { FormSection } from '@/shared/components/form/FormSection';
import { fieldControl } from '@/shared/components/form/form-styles';
import { Field } from '@/features/owner-property/components/Field';
import type { PropertyFormValues } from '@/features/owner-property/schemas/property.schema';

const DOCUMENTS = [
  { label: 'Sertifikat Tanah / Kepemilikan (SHM / HGB / Akta Sewa)', icon: 'material-symbols:description-outline' },
  { label: 'Bukti Bayar PBB Tahun Berjalan / IMB / PBG', icon: 'material-symbols:receipt-long-outline' },
  { label: 'Foto KTP Pemilik / Penanggung Jawab Legal', icon: 'material-symbols:id-card-outline' },
];

export function PropertyDocumentSection() {
  const { register, control, formState } = useFormContext<PropertyFormValues>();
  const foto = useWatch({ control, name: 'foto_kost' });
  const [broken, setBroken] = useState<string | null>(null);
  const err = formState.errors.foto_kost?.message;
  const showPreview = Boolean(foto) && !err && broken !== foto;

  return (
    <FormSection
      id="property-docs"
      step={4}
      icon="material-symbols:folder-managed-outline"
      title="Dokumen Kepemilikan & Bukti Fisik"
      subtitle="Foto fasad untuk katalog serta berkas legal untuk audit kurator."
      aside={
        <span className="flex items-center gap-1 rounded-full bg-surface-high px-2.5 py-1 text-2xs font-semibold text-brand">
          <Icon icon="material-symbols:lock-outline" className="size-3.5" aria-hidden="true" />
          Khusus Audit Internal
        </span>
      }
    >
      <Field id="foto_kost" label="Foto Bukti Fisik Bangunan (URL Foto Fasad Depan)" error={err} hint="Tempel tautan foto asli tanpa filter ekstrem. Foto ini tampil sebagai sampul di katalog.">
        <input
          id="foto_kost"
          type="url"
          {...register('foto_kost')}
          aria-invalid={err ? true : undefined}
          aria-describedby={err ? 'foto_kost-error' : undefined}
          placeholder="https://..."
          className={fieldControl}
        />
      </Field>
      {showPreview && (
        <figure className="overflow-hidden rounded-xl border border-line">
          <img src={foto} alt="Pratinjau foto fasad kos" onError={() => setBroken(foto)} className="h-48 w-full object-cover" />
          <figcaption className="bg-surface-low px-3 py-2 text-2xs font-semibold tracking-label text-body">FASAD UTAMA • PRATINJAU</figcaption>
        </figure>
      )}
      <ul className="flex flex-col gap-3">
        {DOCUMENTS.map((d, i) => (
          <li key={d.label} className="flex items-center gap-3 rounded-xl border border-dashed border-line bg-surface-low/60 px-4 py-3">
            <Icon icon={d.icon} className="size-6 shrink-0 text-muted" aria-hidden="true" />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-ink">
                {String.fromCharCode(97 + i)}. {d.label}
              </p>
              <p className="text-2xs text-muted">PDF, JPG, PNG (Maks 10 MB) • diserahkan saat audit kurator</p>
            </div>
            <span className="shrink-0 rounded-full bg-surface-high px-2.5 py-1 text-2xs font-semibold text-body">Segera Hadir</span>
          </li>
        ))}
      </ul>
    </FormSection>
  );
}
