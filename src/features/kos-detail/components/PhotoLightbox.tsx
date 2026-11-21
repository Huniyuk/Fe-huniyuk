import { useEffect, useRef } from 'react';
import { Icon } from '@iconify/react';
import type { KosPhoto } from '@/features/kos-detail/types/kos-detail.type';

interface PhotoLightboxProps {
  photos: KosPhoto[];
  /** null = tertutup. */
  index: number | null;
  onChange: (index: number | null) => void;
}

const navButton =
  'absolute top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink shadow-md transition hover:bg-white';

/** Penampil foto layar penuh berbasis <dialog> (Esc menutup, panah kiri/kanan berpindah foto). */
export function PhotoLightbox({ photos, index, onChange }: PhotoLightboxProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const open = index !== null;

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  const go = (step: number) => {
    if (index === null) return;
    onChange((index + step + photos.length) % photos.length);
  };

  const photo = index === null ? null : photos[index];

  return (
    <dialog
      ref={ref}
      onClose={() => onChange(null)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') go(1);
        if (e.key === 'ArrowLeft') go(-1);
      }}
      aria-label="Galeri foto kamar"
      className="m-auto w-[960px] max-w-[calc(100%-2rem)] overflow-visible bg-transparent p-0 backdrop:bg-slate-950/80 backdrop:backdrop-blur-sm"
    >
      {photo && (
        <figure className="relative flex flex-col gap-3">
          <img src={photo.src} alt={photo.alt} className="max-h-[75vh] w-full rounded-2xl bg-slate-900 object-contain" />
          <figcaption className="flex items-center justify-between gap-4 text-sm text-white">
            <span>{photo.caption ?? photo.alt}</span>
            <span className="shrink-0 text-white/70">
              {(index ?? 0) + 1} / {photos.length}
            </span>
          </figcaption>
          <button type="button" onClick={() => go(-1)} aria-label="Foto sebelumnya" className={`${navButton} left-3`}>
            <Icon icon="material-symbols:chevron-left" className="size-6" aria-hidden="true" />
          </button>
          <button type="button" onClick={() => go(1)} aria-label="Foto berikutnya" className={`${navButton} right-3`}>
            <Icon icon="material-symbols:chevron-right" className="size-6" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onChange(null)}
            aria-label="Tutup galeri"
            className="absolute -top-3 -right-3 flex size-9 items-center justify-center rounded-full bg-white text-ink shadow-md hover:bg-surface-low"
          >
            <Icon icon="material-symbols:close" className="size-5" aria-hidden="true" />
          </button>
        </figure>
      )}
    </dialog>
  );
}
