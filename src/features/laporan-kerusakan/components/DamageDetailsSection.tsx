import { useWatch, type UseFormReturn } from 'react-hook-form';
import { cn } from '@/shared/utils/cn';
import { FormSection } from '@/features/laporan-kerusakan/components/FormSection';
import { CategoryPicker } from '@/features/laporan-kerusakan/components/CategoryPicker';
import { fieldControl, fieldError, fieldLabel } from '@/features/laporan-kerusakan/components/form-styles';
import { DESC_MAX, DESC_MIN, type LaporanFormValues } from '@/features/laporan-kerusakan/schemas/laporan.schema';

export function DamageDetailsSection({ form }: { form: UseFormReturn<LaporanFormValues> }) {
  const {
    register,
    setValue,
    control,
    formState: { errors },
  } = form;
  const kategori = useWatch({ control, name: 'kategori' });
  const deskripsi = useWatch({ control, name: 'deskripsi' }) ?? '';

  return (
    <FormSection id="bagian-2" step={2} icon="material-symbols:build-outline" title="Rincian Kendala & Kerusakan" subtitle="Pilih kategori dan jelaskan pokok permasalahan">
      <div className="flex flex-col gap-3">
        <p className={fieldLabel}>Kategori Fasilitas *</p>
        <CategoryPicker value={kategori} invalid={Boolean(errors.kategori)} onChange={(v) => setValue('kategori', v, { shouldValidate: Boolean(errors.kategori) })} />
        {errors.kategori && <p role="alert" className={fieldError}>{errors.kategori.message}</p>}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="judul" className={fieldLabel}>
          Judul / Pokok Masalah *
        </label>
        <input id="judul" placeholder="AC meneteskan air & tidak dingin" aria-invalid={Boolean(errors.judul)} className={fieldControl} {...register('judul')} />
        {errors.judul && <p role="alert" className={fieldError}>{errors.judul.message}</p>}
      </div>

      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between gap-2">
          <label htmlFor="deskripsi" className={fieldLabel}>
            Deskripsi Detail &amp; Gejala Kerusakan *
          </label>
          <span className="text-2xs text-muted">
            Min. {DESC_MIN} karakter • {deskripsi.length}/{DESC_MAX}
          </span>
        </div>
        <textarea
          id="deskripsi"
          rows={6}
          maxLength={DESC_MAX}
          placeholder="Jelaskan sejak kapan kerusakan terjadi, lokasi persisnya, dan gejala yang Anda lihat."
          aria-invalid={Boolean(errors.deskripsi)}
          className={cn(fieldControl, 'resize-y leading-6')}
          {...register('deskripsi')}
        />
        {errors.deskripsi && <p role="alert" className={fieldError}>{errors.deskripsi.message}</p>}
      </div>
    </FormSection>
  );
}
