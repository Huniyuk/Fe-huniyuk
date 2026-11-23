import { useState } from 'react';
import { Icon } from '@iconify/react';
import { cn } from '@/shared/utils/cn';
import { PhotoLightbox } from '@/features/kos-detail/components/PhotoLightbox';
import type { KosPhoto } from '@/features/kos-detail/types/kos-detail.type';

const pill = 'absolute rounded-full bg-white/95 px-2 py-0.5 text-2xs font-medium text-ink shadow-sm';

function tileClass(count: number, i: number) {
  if (count === 1) return 'h-60 sm:h-80 lg:h-[481px]';
  if (count >= 5) return i === 0 ? 'col-span-2 h-60 sm:h-80 lg:col-span-1 lg:row-span-2 lg:h-auto' : 'h-28 sm:h-36 lg:h-auto';
  return i === 0 && count === 3 ? 'col-span-2 h-60 sm:h-80' : 'h-40 sm:h-64';
}

export function PhotoGallery({ photos }: { photos: KosPhoto[] }) {
  const [active, setActive] = useState<number | null>(null);
  const tiles = photos.slice(0, 5);
  const count = tiles.length;

  if (count === 0) {
    return (
      <div className="flex h-60 flex-col items-center justify-center gap-2 rounded-2xl bg-surface-mid text-body sm:h-80">
        <Icon icon="material-symbols:imagesmode-outline" className="size-10" aria-hidden="true" />
        <p className="text-sm">Pemilik belum mengunggah foto kos.</p>
      </div>
    );
  }

  return (
    <>
      <div
        className={cn(
          'grid gap-1.5 overflow-hidden rounded-2xl lg:gap-2',
          count === 1 ? 'grid-cols-1' : 'grid-cols-2',
          count >= 5 && 'lg:h-[481px] lg:grid-cols-[2fr_1fr_1fr] lg:grid-rows-[150px_1fr]',
        )}
      >
        {tiles.map((photo, i) => (
          <button
            key={`${photo.src}-${i}`}
            type="button"
            onClick={() => setActive(i)}
            aria-label={`Lihat foto: ${photo.alt}`}
            className={cn(
              'group relative overflow-hidden bg-surface-mid focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-brand',
              tileClass(count, i),
            )}
          >
            <img
              src={photo.src}
              alt=""
              loading={i === 0 ? 'eager' : 'lazy'}
              className="size-full object-cover transition duration-300 group-hover:scale-[1.03]"
            />
            {photo.caption && <span className={cn(pill, 'bottom-2.5 left-2.5')}>{photo.caption}</span>}
            {photos.length > 1 && i === count - 1 && (
              <span className={cn(pill, 'bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1 px-2.5 py-1 whitespace-nowrap')}>
                <Icon icon="material-symbols:photo-library-outline" className="size-3.5 text-brand" aria-hidden="true" />
                {photos.length} Foto
              </span>
            )}
          </button>
        ))}
      </div>

      <PhotoLightbox photos={photos} index={active} onChange={setActive} />
    </>
  );
}
