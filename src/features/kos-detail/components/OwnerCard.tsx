import { Icon } from '@iconify/react';
import { cn } from '@/shared/utils/cn';
import { SafeImage } from '@/shared/components/ui/SafeImage';
import { initialsOf } from '@/shared/utils/initials';
import { cardClass } from '@/features/kos-detail/components/SectionCard';
import type { KosOwner } from '@/features/kos-detail/types/kos-detail.type';

export function OwnerCard({ owner, kosName }: { owner: KosOwner; kosName: string }) {
  const message = encodeURIComponent(`Halo ${owner.name}, saya ingin bertanya tentang ${kosName} di HuniYuk.`);

  return (
    <section aria-label="Pemilik kos" className={cn(cardClass, 'flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between')}>
      <div className="flex items-center gap-4">
        <span className="relative shrink-0">
          <SafeImage
            src={owner.avatar}
            alt={`Foto ${owner.name}`}
            className="size-16 rounded-full object-cover"
            fallback={
              <span className="flex size-16 items-center justify-center rounded-full bg-aqua text-lg font-extrabold text-brand">
                {initialsOf(owner.name)}
              </span>
            }
          />
          {owner.online && (
            <span className="absolute right-0.5 bottom-0.5 size-3 rounded-full bg-brand-green ring-2 ring-white" title="Sedang online" />
          )}
        </span>
        <div className="flex min-w-0 flex-col gap-0.5">
          <p className="flex flex-wrap items-center gap-2">
            <span className="text-lg font-bold text-ink">{owner.name}</span>
            <span className="flex items-center gap-0.5 rounded-full bg-mint-bright px-2 py-0.5 text-[10px] font-semibold text-on-mint">
              <Icon icon="material-symbols:verified-user-outline" className="size-3" aria-hidden="true" />
              {owner.badge}
            </span>
          </p>
          <p className="text-sm text-body">{owner.since}</p>
          <p className="flex flex-wrap items-center gap-x-2 text-2xs text-body">
            <span className="flex items-center gap-0.5 font-medium text-brand-green">
              <Icon icon="material-symbols:bolt-outline" className="size-3.5" aria-hidden="true" />
              {owner.responseTime}
            </span>
            <span aria-hidden="true" className="size-1 rounded-full bg-body" />
            {owner.satisfaction}
          </p>
        </div>
      </div>

      <a
        href={`https://wa.me/${owner.whatsapp}?text=${message}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex shrink-0 items-center justify-center gap-2 rounded-lg bg-surface-low px-4 py-2.5 text-xs font-semibold text-brand transition hover:bg-surface-mid"
      >
        <Icon icon="material-symbols:chat-outline" className="size-4" aria-hidden="true" />
        Tanya Pemilik / WhatsApp
      </a>
    </section>
  );
}
