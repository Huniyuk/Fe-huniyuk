import { Icon } from '@iconify/react';
import { SafeImage } from '@/shared/components/ui/SafeImage';

const SHOWN = 4;
const isVideo = (name: string) => /\.(mp4|mov|webm|m4v)$/i.test(name);

function Thumb({ url, name, more }: { url: string; name: string; more: number }) {
  const video = isVideo(name) || isVideo(url);

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      title={name}
      className="relative flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-surface-low text-brand transition hover:ring-2 hover:ring-brand/30"
    >
      {video ? (
        <Icon icon="material-symbols:movie-outline" className="size-6" aria-hidden="true" />
      ) : (
        <SafeImage
          src={url}
          alt={name}
          loading="lazy"
          className="size-full object-cover"
          fallback={<Icon icon="material-symbols:broken-image-outline" className="size-6" aria-hidden="true" />}
        />
      )}
      {more > 0 && <span className="absolute inset-0 flex items-center justify-center bg-ink/60 text-sm font-bold text-white">+{more}</span>}
      <span className="sr-only">Buka bukti {name}</span>
    </a>
  );
}

export function ReportPhotos({ photos }: { photos: { url: string; name: string }[] }) {
  if (photos.length === 0) return <span className="text-2xs text-muted">Tanpa foto bukti</span>;
  const shown = photos.slice(0, SHOWN);
  return (
    <div className="flex flex-col gap-1.5">
      <span className="flex items-center gap-1 text-2xs font-semibold text-body">
        <Icon icon="material-symbols:photo-camera-outline" className="size-3.5" aria-hidden="true" />
        Bukti Kerusakan ({photos.length})
      </span>
      <ul className="flex flex-wrap gap-2">
        {shown.map((p, i) => (
          <li key={`${p.url}-${i}`}>
            <Thumb url={p.url} name={p.name} more={i === SHOWN - 1 ? photos.length - SHOWN : 0} />
          </li>
        ))}
      </ul>
    </div>
  );
}
