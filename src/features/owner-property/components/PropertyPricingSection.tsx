import { useFormContext, useWatch } from 'react-hook-form';
import { FormSection } from '@/shared/components/form/FormSection';
import { fieldControl } from '@/shared/components/form/form-styles';
import { cn } from '@/shared/utils/cn';
import { Field } from '@/features/owner-property/components/Field';
import { DESC_MAX, type PropertyFormValues } from '@/features/owner-property/schemas/property.schema';

const prefix = 'pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-sm font-semibold text-muted';

export function PropertyPricingSection() {
  const { register, control, formState } = useFormContext<PropertyFormValues>();
  const e = formState.errors;
  const desc = useWatch({ control, name: 'deskripsi' }) ?? '';
  const ctl = (name: keyof PropertyFormValues) => ({ 'aria-invalid': e[name] ? true : undefined, 'aria-describedby': e[name] ? `${name}-error` : undefined });

  return (
    <FormSection id="property-pricing" step={3} icon="material-symbols:payments-outline" title="Tarif, Fasilitas & Deskripsi" subtitle="Harga sewa dan informasi yang tampil di katalog publik.">
      <div className="grid gap-5 sm:grid-cols-3">
        <Field id="harga" label="Tarif Sewa (Per Bulan)" required error={e.harga?.message} className="sm:col-span-2">
          <div className="relative">
            <span className={prefix}>Rp</span>
            <input id="harga" inputMode="numeric" {...register('harga')} {...ctl('harga')} placeholder="1750000" className={cn(fieldControl, 'pl-11')} />
          </div>
        </Field>
        <Field id="kapasitas_per_kamar" label="Kapasitas / Kamar" required error={e.kapasitas_per_kamar?.message}>
          <div className="relative">
            <input id="kapasitas_per_kamar" inputMode="numeric" {...register('kapasitas_per_kamar')} {...ctl('kapasitas_per_kamar')} className={cn(fieldControl, 'pr-16')} />
            <span className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-sm text-muted">Orang</span>
          </div>
        </Field>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="biaya_listrik_air" label="Biaya Listrik & Air / Orang" error={e.biaya_listrik_air?.message} hint="Kosongkan bila sudah termasuk tarif sewa.">
          <div className="relative">
            <span className={prefix}>Rp</span>
            <input id="biaya_listrik_air" inputMode="numeric" {...register('biaya_listrik_air')} {...ctl('biaya_listrik_air')} placeholder="0" className={cn(fieldControl, 'pl-11')} />
          </div>
        </Field>
        <Field id="nama_fasilitas" label="Fasilitas Utama" error={e.nama_fasilitas?.message} hint="Sesuai nama fasilitas yang terdaftar, contoh: WiFi.">
          <input id="nama_fasilitas" {...register('nama_fasilitas')} {...ctl('nama_fasilitas')} placeholder="WiFi" className={fieldControl} />
        </Field>
      </div>
      <Field id="deskripsi" label="Deskripsi Properti" required error={e.deskripsi?.message}>
        <textarea
          id="deskripsi"
          rows={4}
          maxLength={DESC_MAX}
          {...register('deskripsi')}
          {...ctl('deskripsi')}
          placeholder="Ceritakan keunggulan kos, akses transportasi, aturan penghuni, dan fasilitas bersama."
          className={cn(fieldControl, 'resize-none')}
        />
        <span className="self-end text-2xs text-muted">
          {desc.length}/{DESC_MAX}
        </span>
      </Field>
    </FormSection>
  );
}
