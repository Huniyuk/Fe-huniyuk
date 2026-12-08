import { useEffect, useMemo, useState } from 'react';
import { Icon } from '@iconify/react';
import { useFormContext, useWatch } from 'react-hook-form';
import { toast } from 'sonner';
import { FormSection } from '@/shared/components/form/FormSection';
import { fieldControl } from '@/shared/components/form/form-styles';
import { Field } from '@/features/owner-property/components/Field';
import type { PropertyFormValues } from '@/features/owner-property/schemas/property.schema';

const MAX_BYTES = 10 * 1024 * 1024;

type DocFieldName = 'dokumen_sertifikat' | 'dokumen_pbb' | 'dokumen_ktp';

const DOCUMENTS: { name: DocFieldName; label: string; icon: string }[] = [
  { name: 'dokumen_sertifikat', label: 'Sertifikat Tanah / Kepemilikan (SHM / HGB / Akta Sewa)', icon: 'material-symbols:description-outline' },
  { name: 'dokumen_pbb', label: 'Bukti Bayar PBB Tahun Berjalan / IMB / PBG', icon: 'material-symbols:receipt-long-outline' },
  { name: 'dokumen_ktp', label: 'Foto KTP Pemilik / Penanggung Jawab Legal', icon: 'material-symbols:id-card-outline' },
];

const formatSize = (bytes: number) => (bytes >= 1024 * 1024 ? `${(bytes / (1024 * 1024)).toFixed(1)} MB` : `${Math.round(bytes / 1024)} KB`);

export function PropertyDocumentSection() {
  const { register, control, setValue, formState } = useFormContext<PropertyFormValues>();
  const foto = useWatch({ control, name: 'foto_kost' });
  const fotoFile = useWatch({ control, name: 'foto_file' });
  const docFiles = {
    dokumen_sertifikat: useWatch({ control, name: 'dokumen_sertifikat' }),
    dokumen_pbb: useWatch({ control, name: 'dokumen_pbb' }),
    dokumen_ktp: useWatch({ control, name: 'dokumen_ktp' }),
  };

  const [broken, setBroken] = useState<string | null>(null);
  const previewUrl = useMemo(() => (fotoFile ? URL.createObjectURL(fotoFile) : null), [fotoFile]);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const err = formState.errors.foto_kost?.message;
  const activePreview = previewUrl || (foto && !err && broken !== foto ? foto : null);

  const pickFile = (name: 'foto_file' | DocFieldName, file: File | undefined) => {
    if (!file) return;
    if (file.size > MAX_BYTES) {
      toast.error(`Ukuran berkas "${file.name}" melebihi batas maksimal 10 MB.`);
      return;
    }
    setValue(name, file, { shouldDirty: true });
  };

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
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="foto_kost" label="Tautan Foto Fasad Depan (Opsional)" error={err} hint="Tempel tautan foto atau unggah langsung file gambar di sebelah.">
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
        <div className="flex flex-col gap-1.5">
          <span className="text-sm font-semibold text-ink">Unggah Foto Fasad (Opsional)</span>
          <label className="flex h-12 cursor-pointer items-center justify-between gap-2 rounded-xl border border-dashed border-brand/50 bg-surface-low px-4 text-xs font-semibold text-brand transition hover:bg-teal-50">
            <span className="truncate">{fotoFile ? `${fotoFile.name} (${formatSize(fotoFile.size)})` : 'Pilih gambar fasad (JPG/PNG/WebP)'}</span>
            <Icon icon="material-symbols:upload-file-outline" className="size-5 shrink-0" aria-hidden="true" />
            <input type="file" accept=".jpg,.jpeg,.png,.webp" className="sr-only" onChange={(e) => pickFile('foto_file', e.target.files?.[0])} />
          </label>
          {fotoFile && (
            <button type="button" onClick={() => setValue('foto_file', null, { shouldDirty: true })} className="self-start text-2xs font-semibold text-danger hover:underline">
              Hapus foto terunggah
            </button>
          )}
        </div>
      </div>

      {activePreview && (
        <figure className="overflow-hidden rounded-xl border border-line">
          <img src={activePreview} alt="Pratinjau foto fasad kos" onError={() => setBroken(foto)} className="h-48 w-full object-cover" />
          <figcaption className="bg-surface-low px-3 py-2 text-2xs font-semibold tracking-label text-body">FASAD UTAMA • PRATINJAU</figcaption>
        </figure>
      )}

      <ul className="flex flex-col gap-3">
        {DOCUMENTS.map((d, i) => {
          const picked = docFiles[d.name];
          return (
            <li key={d.label} className="flex flex-wrap items-center gap-3 rounded-xl border border-dashed border-line bg-surface-low/60 px-4 py-3">
              <Icon icon={d.icon} className="size-6 shrink-0 text-brand" aria-hidden="true" />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-ink">
                  {String.fromCharCode(97 + i)}. {d.label}
                </p>
                <p className="text-2xs text-muted">
                  {picked ? `Dipilih: ${picked.name} (${formatSize(picked.size)})` : 'PDF, JPG, PNG, WebP (Maks 10 MB)'}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                {picked && (
                  <button
                    type="button"
                    onClick={() => setValue(d.name, null, { shouldDirty: true })}
                    className="rounded-lg border border-red-200 bg-white px-2.5 py-1.5 text-2xs font-semibold text-danger hover:bg-red-50"
                  >
                    Hapus
                  </button>
                )}
                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-brand px-3 py-1.5 text-2xs font-semibold text-white transition hover:brightness-110">
                  <Icon icon="material-symbols:upload-outline" className="size-4" aria-hidden="true" />
                  {picked ? 'Ganti Berkas' : 'Unggah Berkas'}
                  <input
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png,.webp"
                    className="sr-only"
                    onChange={(e) => pickFile(d.name, e.target.files?.[0])}
                  />
                </label>
              </div>
            </li>
          );
        })}
      </ul>
    </FormSection>
  );
}
