import { Link } from 'react-router-dom';
import type { UseFormReturn } from 'react-hook-form';
import type { UseQueryResult } from '@tanstack/react-query';
import { PATHS } from '@/shared/config/paths';
import type { SessionUser } from '@/shared/stores/auth.store';
import { Badge } from '@/shared/components/ui/Badge';
import { FormSection } from '@/features/laporan-kerusakan/components/FormSection';
import { fieldControl, fieldError, fieldLabel } from '@/features/laporan-kerusakan/components/form-styles';
import type { LaporanFormValues } from '@/features/laporan-kerusakan/schemas/laporan.schema';
import type { KosOption } from '@/features/laporan-kerusakan/types/laporan.type';

interface ReporterSectionProps {
  form: UseFormReturn<LaporanFormValues>;
  user: SessionUser | null;
  kosOptions: UseQueryResult<KosOption[]>;
  roomLine: string;
}

export function ReporterSection({ form, user, kosOptions, roomLine }: ReporterSectionProps) {
  const {
    register,
    formState: { errors },
  } = form;

  return (
    <FormSection
      id="bagian-1"
      step={1}
      icon="material-symbols:person-pin-outline"
      title="Data Kamar & Penghuni"
      subtitle="Terverifikasi otomatis dari profil sewa aktif Anda"
      aside={
        <Badge tone="successSoft" shape="pill" icon="material-symbols:verified-outline">
          Terverifikasi
        </Badge>
      }
    >
      <div className="grid gap-4 md:grid-cols-2">
        <div className="flex flex-col gap-1 rounded-xl bg-surface-low p-4">
          <span className="text-2xs font-semibold tracking-label text-muted">NAMA PENGHUNI</span>
          <span className="text-base font-bold text-ink">{user?.name ?? '-'}</span>
          {roomLine && <span className="text-xs text-body">{roomLine}</span>}
        </div>
        <div className="flex flex-col gap-1 rounded-xl bg-surface-low p-4">
          <span className="text-2xs font-semibold tracking-label text-muted">KONTAK WHATSAPP AKTIF</span>
          {user?.phone ? (
            <>
              <span className="text-base font-bold text-ink">{user.phone}</span>
              <span className="text-xs text-body">Notifikasi update tiket dikirim ke nomor ini</span>
            </>
          ) : (
            <span className="text-xs text-body">
              Nomor belum diisi.{' '}
              <Link to={PATHS.profile} className="font-semibold text-brand hover:underline">
                Lengkapi di Profil
              </Link>{' '}
              agar update tiket bisa dikirim.
            </span>
          )}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-[2fr_1fr]">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="kost_id" className={fieldLabel}>
            Kos Tempat Tinggal *
          </label>
          <select id="kost_id" aria-invalid={Boolean(errors.kost_id)} disabled={kosOptions.isPending} className={fieldControl} {...register('kost_id')}>
            <option value="">{kosOptions.isPending ? 'Memuat daftar kos…' : kosOptions.isError ? 'Gagal memuat daftar kos' : 'Pilih kos'}</option>
            {kosOptions.data?.map((k) => (
              <option key={k.id} value={k.id}>
                {k.name}
                {k.address ? ` — ${k.address}` : ''}
              </option>
            ))}
          </select>
          {errors.kost_id && <p role="alert" className={fieldError}>{errors.kost_id.message}</p>}
          {kosOptions.isError && (
            <button type="button" onClick={() => void kosOptions.refetch()} className="self-start text-2xs font-semibold text-brand hover:underline">
              Muat ulang daftar kos
            </button>
          )}
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="kamar_nomor" className={fieldLabel}>
            Nomor Kamar
          </label>
          <input id="kamar_nomor" placeholder="mis. 204" aria-invalid={Boolean(errors.kamar_nomor)} className={fieldControl} {...register('kamar_nomor')} />
          {errors.kamar_nomor && <p role="alert" className={fieldError}>{errors.kamar_nomor.message}</p>}
        </div>
      </div>
    </FormSection>
  );
}
