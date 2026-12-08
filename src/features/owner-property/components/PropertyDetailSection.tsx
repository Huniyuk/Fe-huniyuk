import { Controller, useFormContext, useWatch } from 'react-hook-form';
import { FormSection } from '@/shared/components/form/FormSection';
import { fieldControl } from '@/shared/components/form/form-styles';
import { Dropdown } from '@/shared/components/ui/Dropdown';
import { cn } from '@/shared/utils/cn';
import { Field } from '@/features/owner-property/components/Field';
import { cityOptionsFor, PROVINCE_OPTIONS } from '@/features/owner-property/data/indonesia-regions';
import { KOS_TYPES, type PropertyFormValues } from '@/features/owner-property/schemas/property.schema';

const TYPE_LABEL: Record<(typeof KOS_TYPES)[number], string> = { Campur: 'Campur', Putra: 'Khusus Putra', Putri: 'Khusus Putri' };

export function PropertyDetailSection() {
  const { register, control, setValue, formState } = useFormContext<PropertyFormValues>();
  const e = formState.errors;
  const tipe = useWatch({ control, name: 'tipe' });
  const provinsi = useWatch({ control, name: 'provinsi' });
  const cities = cityOptionsFor(provinsi);
  const ctl = (name: keyof PropertyFormValues) => ({ 'aria-invalid': e[name] ? true : undefined, 'aria-describedby': e[name] ? `${name}-error` : undefined });

  return (
    <FormSection id="property-detail" step={2} icon="material-symbols:apartment" title="Informasi Detail Properti & Kos" subtitle="Nama komersial, klasifikasi penghuni, dan presisi lokasi.">
      <div className="grid gap-5 sm:grid-cols-[1fr_180px]">
        <Field id="nama_kost" label="Nama Properti / Bangunan Kos" required error={e.nama_kost?.message}>
          <input id="nama_kost" {...register('nama_kost')} {...ctl('nama_kost')} placeholder="Contoh: Kos Griya Asri Harmoni 2" className={fieldControl} />
        </Field>
        <Field id="jumlah_kamar" label="Total Unit Kamar" required error={e.jumlah_kamar?.message}>
          <div className="relative">
            <input id="jumlah_kamar" inputMode="numeric" {...register('jumlah_kamar')} {...ctl('jumlah_kamar')} placeholder="16" className={cn(fieldControl, 'pr-16')} />
            <span className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-sm text-muted">Pintu</span>
          </div>
        </Field>
      </div>

      <fieldset className="flex flex-col gap-2">
        <legend className="mb-2 text-sm font-semibold text-ink">
          Jenis / Tipe Kos Penghuni <span className="text-danger">*</span>
        </legend>
        <div className="grid grid-cols-3 gap-2 rounded-xl bg-surface-low p-1.5">
          {KOS_TYPES.map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={tipe === t}
              onClick={() => setValue('tipe', t, { shouldValidate: true, shouldDirty: true })}
              className={cn('rounded-lg px-3 py-2 text-sm font-semibold transition', tipe === t ? 'bg-white text-brand shadow-xs' : 'text-body hover:text-ink')}
            >
              {TYPE_LABEL[t]}
            </button>
          ))}
        </div>
      </fieldset>

      <Field id="alamat" label="Alamat Fisik Lengkap" required error={e.alamat?.message}>
        <textarea id="alamat" rows={2} {...register('alamat')} {...ctl('alamat')} placeholder="Jl. Senopati Dalam No. 12, RT 04 / RW 02, Kel. Senayan, Kec. Kebayoran Baru" className={cn(fieldControl, 'resize-none')} />
      </Field>

      <div className="grid gap-5 sm:grid-cols-3">
        <Field id="provinsi" label="Provinsi" required error={e.provinsi?.message}>
          <Controller
            control={control}
            name="provinsi"
            render={({ field }) => (
              <Dropdown
                id="provinsi"
                size="md"
                value={field.value}
                options={[{ value: '', label: 'Pilih Provinsi' }, ...PROVINCE_OPTIONS]}
                invalid={Boolean(e.provinsi)}
                onBlur={field.onBlur}
                onChange={(v) => {
                  field.onChange(v);
                  setValue('kota', '', { shouldDirty: true, shouldValidate: false });
                }}
              />
            )}
          />
        </Field>
        <Field id="kota" label="Kota / Kabupaten" required error={e.kota?.message}>
          <Controller
            control={control}
            name="kota"
            render={({ field }) => (
              <Dropdown
                id="kota"
                size="md"
                value={field.value}
                options={[{ value: '', label: provinsi ? 'Pilih Kota / Kab.' : 'Pilih provinsi dulu' }, ...cities]}
                invalid={Boolean(e.kota)}
                onBlur={field.onBlur}
                onChange={field.onChange}
              />
            )}
          />
        </Field>
        <Field id="kode_pos" label="Kode Pos" required error={e.kode_pos?.message}>
          <input id="kode_pos" inputMode="numeric" maxLength={5} {...register('kode_pos')} {...ctl('kode_pos')} placeholder="12190" className={fieldControl} />
        </Field>
      </div>

      <Field id="koordinat" label="Pinpoint Lokasi Peta (Akurasi GPS)" error={e.koordinat?.message} hint="Titik koordinat akurat memudahkan calon penyewa navigasi via Google Maps / Gojek & Grab.">
        <input id="koordinat" {...register('koordinat')} {...ctl('koordinat')} placeholder="-6.230752, 106.806691" className={fieldControl} />
      </Field>
    </FormSection>
  );
}
