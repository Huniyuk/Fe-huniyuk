import { Icon } from '@iconify/react';
import { Card, CardHeader } from '@/shared/components/ui/Card';
import { Badge } from '@/shared/components/ui/Badge';
import { cn } from '@/shared/utils/cn';
import type { RoomDetail } from '@/features/tenant-dashboard/types/tenant-dashboard.type';

export function RoomDetailCard({ room, className }: { room: RoomDetail | null; className?: string }) {
  if (!room) {
    return (
      <Card id="kamar" aria-labelledby="kamar-title" className={cn('flex scroll-mt-24 flex-col gap-4 p-5 sm:p-7', className)}>
        <CardHeader titleId="kamar-title" icon="material-symbols:meeting-room-outline" tone="teal" title="Detail Hunian & Kamar Saya" />
        <p className="rounded-xl bg-surface-low p-6 text-center text-sm text-muted">Data kamar akan tampil setelah pengelola menerbitkan tagihan sewa untuk Anda.</p>
      </Card>
    );
  }
  const { manager } = room;

  return (
    <Card id="kamar" aria-labelledby="kamar-title" className={cn('scroll-mt-24 overflow-hidden', className)}>
      <CardHeader
        titleId="kamar-title"
        icon="material-symbols:meeting-room-outline"
        tone="teal"
        title="Detail Hunian & Kamar Saya"
        subtitle="Informasi unit tempat tinggal dan inventaris aktif"
        action={
          <Badge tone="highlight" shape="full">
            Kamar {room.number}
          </Badge>
        }
        className="p-5 sm:p-7"
      />

      <div className="grid min-w-0 gap-6 px-5 pb-5 sm:px-7 sm:pb-6 md:grid-cols-12">
        <figure className="relative min-w-0 self-start overflow-hidden rounded-xl md:col-span-5">
          {room.photo ? (
            <img src={room.photo} alt={room.photoAlt} className="h-60 w-full object-cover sm:h-72 md:h-[308px]" />
          ) : (
            <div className="flex h-60 w-full items-center justify-center bg-surface-mid text-body sm:h-72 md:h-[308px]">
              <Icon icon="material-symbols:imagesmode-outline" className="size-10" aria-hidden="true" />
            </div>
          )}
          <figcaption className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-lg bg-white/90 px-3 py-1.5 text-2xs font-semibold tracking-label text-ink shadow-xs backdrop-blur-md">
            <Icon icon="material-symbols:verified-outline" className="size-[18px] text-brand" aria-hidden="true" />
            {room.verifiedLabel}
          </figcaption>
        </figure>

        <div className="flex min-w-0 flex-col justify-between gap-4 md:col-span-7">
          <div className="flex flex-col gap-1 md:pt-1.5">
            <p className="text-2xs font-bold tracking-eyebrow text-brand uppercase">{room.category}</p>
            <h3 className="break-words pt-1 text-xl font-semibold text-ink">{room.name}</h3>
            <p className="flex min-w-0 items-start gap-1.5 break-words text-sm text-muted">
              <Icon icon="material-symbols:location-on-outline" className="mt-0.5 size-4 shrink-0 text-sage" aria-hidden="true" />
              {room.address}
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <p className="text-2xs font-medium tracking-label text-muted">Fasilitas Kamar Termasuk:</p>
            <ul className="flex flex-wrap gap-2">
              {room.facilities.map((f) => (
                <li
                  key={f.label}
                  className="flex items-center gap-1 rounded-lg bg-surface-mid px-2.5 py-1 text-2xs font-medium tracking-label text-ink"
                >
                  <Icon icon={f.icon} className="size-3.5 text-brand" aria-hidden="true" />
                  {f.label}
                </li>
              ))}
            </ul>
          </div>

          {manager && (
          <div className="flex flex-col gap-3 rounded-xl bg-surface-low p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-aqua text-base font-bold text-brand">
                {manager.initials}
              </span>
              <div className="min-w-0">
                <h4 className="text-sm font-semibold tracking-button text-ink">{manager.name}</h4>
                <p className="min-w-0 break-words text-sm text-muted">
                  {manager.phone} • Standby {manager.hours}
                </p>
              </div>
            </div>
            <a
              href={manager.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex shrink-0 items-center justify-center gap-1.5 rounded-lg bg-brand-green px-3.5 py-2 text-2xs font-medium tracking-label text-white transition hover:brightness-110"
            >
              <Icon icon="material-symbols:chat-outline" className="size-[18px]" aria-hidden="true" />
              WhatsApp
            </a>
          </div>
          )}
        </div>
      </div>
    </Card>
  );
}
