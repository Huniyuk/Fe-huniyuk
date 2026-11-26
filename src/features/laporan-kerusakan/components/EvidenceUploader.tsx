import { useEffect, useMemo, useState, type DragEvent } from 'react';
import { Icon } from '@iconify/react';
import { cn } from '@/shared/utils/cn';
import { IMAGE_TYPES, MAX_FILE_MB, MAX_IMAGES, MAX_VIDEOS, validateEvidence } from '@/features/laporan-kerusakan/schemas/laporan.schema';

const MAX_TOTAL = MAX_IMAGES + MAX_VIDEOS;

const formatSize = (bytes: number) => `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
const extension = (name: string) => name.split('.').pop()?.toUpperCase() ?? 'FILE';

function Preview({ file, onRemove }: { file: File; onRemove: () => void }) {
  const isImage = IMAGE_TYPES.includes(file.type);
  const url = useMemo(() => (isImage ? URL.createObjectURL(file) : null), [file, isImage]);
  useEffect(() => () => {
    if (url) URL.revokeObjectURL(url);
  }, [url]);

  return (
    <li className="flex items-center gap-3 rounded-xl border border-line bg-white p-3">
      <span className="relative flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-surface-mid text-brand">
        {url ? <img src={url} alt="" className="size-full object-cover" /> : <Icon icon="material-symbols:movie-outline" className="size-7" aria-hidden="true" />}
        <span className="absolute bottom-1 left-1 rounded bg-ink/80 px-1 text-[10px] font-bold text-white">{extension(file.name)}</span>
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="truncate text-sm font-semibold text-ink">{file.name}</span>
        <span className="text-2xs text-body">{formatSize(file.size)}</span>
        <span className="flex items-center gap-1 text-2xs font-semibold text-brand-green">
          <Icon icon="material-symbols:check-circle-outline" className="size-3.5" aria-hidden="true" />
          Siap diunggah
        </span>
      </span>
      <button
        type="button"
        onClick={onRemove}
        aria-label={`Hapus file ${file.name}`}
        className="flex size-9 shrink-0 items-center justify-center rounded-lg text-body transition hover:bg-danger-soft hover:text-danger"
      >
        <Icon icon="material-symbols:delete-outline" className="size-5" aria-hidden="true" />
      </button>
    </li>
  );
}

interface EvidenceUploaderProps {
  files: File[];
  onChange: (files: File[]) => void;
  serverError?: string;
}

export function EvidenceUploader({ files, onChange, serverError }: EvidenceUploaderProps) {
  const [dragging, setDragging] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);

  const add = (incoming: File[]) => {
    const { accepted, errors: next } = validateEvidence(files, incoming);
    setErrors(next);
    if (accepted.length) onChange([...files, ...accepted]);
  };

  const onDrop = (e: DragEvent) => {
    e.preventDefault();
    setDragging(false);
    add(Array.from(e.dataTransfer.files));
  };

  const shownErrors = serverError ? [...errors, serverError] : errors;

  return (
    <div className="flex flex-col gap-4">
      <label
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        className={cn(
          'group flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed px-6 py-8 text-center transition hover:border-brand hover:bg-teal-50/60 has-[input:focus-visible]:ring-2 has-[input:focus-visible]:ring-brand/30',
          dragging ? 'border-brand bg-teal-50' : 'border-outline bg-surface-low',
        )}
      >
        <span className="flex size-12 items-center justify-center rounded-full bg-white text-brand shadow-sm transition group-hover:scale-105">
          <Icon icon="material-symbols:cloud-upload-outline" className="size-6" aria-hidden="true" />
        </span>
        <span className="text-sm font-semibold text-ink">Seret &amp; lepas foto atau video kerusakan di sini</span>
        <span className="text-xs text-body">
          atau <span className="font-semibold text-brand group-hover:underline">klik di mana saja pada kotak ini</span> untuk memilih dari perangkat
        </span>
        <span className="text-2xs text-muted">Format JPG, PNG, MP4, atau MOV (Ukuran maksimal {MAX_FILE_MB}MB per file)</span>
        <input
          type="file"
          multiple
          accept="image/jpeg,image/png,video/mp4,video/quicktime"
          aria-label="Pilih foto atau video bukti kerusakan"
          className="sr-only"
          onChange={(e) => {
            add(Array.from(e.target.files ?? []));
            e.target.value = '';
          }}
        />
      </label>

      {shownErrors.length > 0 && (
        <ul role="alert" className="flex flex-col gap-1 rounded-xl bg-danger-soft px-4 py-3 text-2xs text-danger-ink">
          {shownErrors.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
      )}

      {files.length > 0 && (
        <div className="flex flex-col gap-3">
          <p className="text-sm font-semibold text-ink">
            File Terlampir ({files.length} / {MAX_TOTAL})
          </p>
          <ul className="grid gap-3 md:grid-cols-2">
            {files.map((file, i) => (
              <Preview key={`${file.name}-${file.lastModified}-${i}`} file={file} onRemove={() => onChange(files.filter((_, idx) => idx !== i))} />
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
