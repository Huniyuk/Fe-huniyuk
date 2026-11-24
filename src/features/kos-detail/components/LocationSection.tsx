import { Icon } from '@iconify/react';
import { SectionCard } from '@/features/kos-detail/components/SectionCard';
import type { KosDetail } from '@/features/kos-detail/types/kos-detail.type';

interface LocationSectionProps {
  name: string;
  address: string;
  location: KosDetail['location'];
  mapUrl: string;
}

export function LocationSection({ name, address, location, mapUrl }: LocationSectionProps) {
  const embedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(location.mapQuery)}&z=15&output=embed`;

  return (
    <SectionCard
      id="lokasi"
      title="Lokasi"
      description={address}
      aside={
        <a href={mapUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-xs font-semibold text-brand hover:underline">
          Buka Google Maps
          <Icon icon="material-symbols:open-in-new" className="size-3.5" aria-hidden="true" />
        </a>
      }
    >
      <div className="relative h-56 overflow-hidden rounded-2xl bg-surface-mid">
        <iframe
          title={`Peta lokasi ${name}`}
          src={embedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="size-full border-0 grayscale-[35%]"
        />
        <div className="pointer-events-none absolute right-4 bottom-4 left-4 flex items-center gap-2.5 rounded-xl bg-white/95 px-3 py-2.5 shadow-md backdrop-blur sm:right-auto sm:max-w-[60%]">
          <Icon icon="material-symbols:location-on-outline" className="size-5 shrink-0 text-brand-green" aria-hidden="true" />
          <span className="flex min-w-0 flex-col">
            <span className="text-xs font-bold text-ink">{name}</span>
            <span className="text-2xs text-body">{address}</span>
          </span>
        </div>
      </div>
    </SectionCard>
  );
}
