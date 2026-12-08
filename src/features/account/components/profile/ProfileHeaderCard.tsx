import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { Icon } from '@iconify/react';
import { toast } from 'sonner';
import { cn } from '@/shared/utils/cn';
import { SafeImage } from '@/shared/components/ui/SafeImage';
import type { ProfileSummary } from '@/features/account/data/profile.data';
import { initialsOf } from '@/shared/utils/initials';

const BADGE_TONE = {
  brand: 'bg-brand/10 text-brand',
  amber: 'bg-amber-100 text-amber-800',
  slate: 'bg-slate-100 text-slate-700',
} as const;

const MAX_PHOTO_BYTES = 2 * 1024 * 1024;

interface ProfileHeaderCardProps {
  name: string;
  email: string;
  avatarUrl: string | null;
  summary: ProfileSummary;
  onFileChange: (file: File | null) => void;
  onRemoveSaved: () => void;
  removing?: boolean;
}

export function ProfileHeaderCard({ name, email, avatarUrl, summary, onFileChange, onRemoveSaved, removing = false }: ProfileHeaderCardProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const photo = preview ?? avatarUrl;

  useEffect(() => () => {
    if (preview) URL.revokeObjectURL(preview);
  }, [preview]);

  const onPick = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      toast.error('File harus berupa gambar (JPG/PNG).');
      return;
    }
    if (file.size > MAX_PHOTO_BYTES) {
      toast.error('Ukuran foto maksimal 2 MB.');
      return;
    }
    setPreview(URL.createObjectURL(file));
    onFileChange(file);
    toast.info('Foto dipilih. Tekan "Simpan Perubahan" untuk menyimpan.');
  };

  const initials = initialsOf(name);

  return (
    <div className="flex flex-col gap-5 border-b border-line/60 pb-6 sm:flex-row sm:items-center">
      <div className="relative w-fit shrink-0">
        <div className="flex size-24 items-center justify-center overflow-hidden rounded-full border-4 border-white bg-brand/10 shadow-[0_10px_20px_-8px_rgba(0,104,95,0.35)] sm:size-28">
          <SafeImage
            src={photo}
            alt={`Foto profil ${name}`}
            className="size-full object-cover"
            fallback={<span className="text-3xl font-extrabold text-brand">{initials}</span>}
          />
        </div>
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          aria-label="Ganti foto profil"
          className="absolute right-0 bottom-0 flex size-9 items-center justify-center rounded-full border-2 border-white bg-brand text-white shadow-md transition hover:brightness-110"
        >
          <Icon icon="material-symbols:photo-camera-outline" className="size-4" aria-hidden="true" />
        </button>
        <input ref={inputRef} type="file" accept="image/png,image/jpeg,image/webp" className="sr-only" tabIndex={-1} onChange={onPick} />
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="text-2xl font-extrabold text-ink">{name}</h1>
          {summary.badges.map((b) => (
            <span key={b.label} className={cn('flex items-center gap-1 rounded-full px-2.5 py-0.5 text-2xs font-bold', BADGE_TONE[b.tone])}>
              {b.icon && <Icon icon={b.icon} className="size-3.5" aria-hidden="true" />}
              {b.label}
            </span>
          ))}
        </div>
        {summary.subtitle && <p className="text-sm font-semibold text-body">{summary.subtitle}</p>}
        <p className="flex flex-wrap gap-x-2 gap-y-1 text-xs text-muted">
          {[summary.meta[0], email, ...summary.meta.slice(1)].filter(Boolean).map((m, i) => (
            <span key={m} className="flex items-center gap-2">
              {i > 0 && <span aria-hidden="true">•</span>}
              {m}
            </span>
          ))}
        </p>
        <div className="flex flex-wrap gap-2 pt-1">
          <button type="button" onClick={() => inputRef.current?.click()} className="flex items-center gap-1.5 rounded-lg bg-brand/10 px-3 py-1.5 text-xs font-semibold text-brand transition hover:bg-brand/15">
            <Icon icon="material-symbols:upload" className="size-4" aria-hidden="true" />
            Unggah Foto Baru
          </button>
          <button
            type="button"
            disabled={(!preview && !avatarUrl) || removing}
            title={!preview && !avatarUrl ? 'Belum ada foto profil' : undefined}
            onClick={() => {
              if (preview) {
                setPreview(null);
                onFileChange(null);
                return;
              }
              onRemoveSaved();
            }}
            className="flex items-center gap-1.5 rounded-lg border border-line px-3 py-1.5 text-xs font-semibold text-danger transition hover:bg-danger-soft disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Icon icon="material-symbols:delete-outline" className="size-4" aria-hidden="true" />
            {preview ? 'Batalkan Foto Baru' : removing ? 'Menghapus…' : 'Hapus Foto'}
          </button>
        </div>
      </div>
    </div>
  );
}