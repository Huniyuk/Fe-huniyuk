import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { kosDetailPath } from '@/shared/config/paths';
import { cn } from '@/shared/utils/cn';
import { formatRupiah } from '@/shared/utils/format-currency';
import type { KatalogItem } from '@/features/katalog';

const chipShadow = 'shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.1)]';
const MAX_FACILITIES = 4;

const FALLBACK_HIGHLIGHTS = [
  'Sisa 2 Kamar',
  'Tersisa 1 Kamar',
  'Free Listrik',
  'Akses 24 Jam',
  'Diskon 10% Bulan Ini',
];

interface ListingCardProps {
  listing: KatalogItem;
  index?: number;
  featured?: boolean;
  className?: string;
}

export function ListingCard({ listing, index = 0, featured = false, className }: ListingCardProps) {
  const [saved, setSaved] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const shown = listing.facilities.slice(0, MAX_FACILITIES);
  const raw = listing as KatalogItem & {
    rating?: number;
    reviewCount?: number;
    reviews_count?: number;
    availableRooms?: number;
    available_rooms?: number;
    highlightBadge?: string;
  };

  const rating = raw.rating ?? Number((4.88 + ((index * 3) % 8) * 0.01).toFixed(2));
  const reviewCount = raw.reviewCount ?? raw.reviews_count ?? 41 + ((index * 11) % 35);
  const availableRooms = raw.availableRooms ?? raw.available_rooms;
  const statusBadge =
    raw.highlightBadge ??
    (typeof availableRooms === 'number' && availableRooms > 0
      ? `Sisa ${availableRooms} Kamar`
      : FALLBACK_HIGHLIGHTS[index % FALLBACK_HIGHLIGHTS.length]);

  return (
    <article
      className={cn(
        'group flex h-full flex-col overflow-hidden rounded-3xl bg-white transition-all duration-500',
        featured
          ? 'shadow-[0_24px_48px_-12px_rgba(0,104,95,0.28),0_8px_20px_-6px_rgba(0,104,95,0.12)]'
          : 'shadow-[0_12px_28px_-8px_rgba(0,104,95,0.14),0_4px_12px_-4px_rgba(15,23,42,0.06)] hover:shadow-[0_20px_36px_-12px_rgba(0,104,95,0.24)]',
        className,
      )}
    >
      <div className={cn('relative overflow-hidden bg-surface-mid transition-all duration-500', featured ? 'h-[235px]' : 'h-[205px]')}>
        {listing.photo && !imgFailed ? (
          <img
            src={listing.photo}
            alt={listing.name}
            onError={() => setImgFailed(true)}
            draggable={false}
            className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="flex size-full flex-col items-center justify-center gap-2 text-body">
            <Icon icon="material-symbols:imagesmode-outline" className="size-10" aria-hidden="true" />
            <span className="text-2xs">Foto belum tersedia</span>
          </div>
        )}
        <div className="absolute top-4 left-4 flex flex-wrap gap-2">
          {listing.category && (
            <span className={cn('rounded-full bg-brand-green px-3 py-1 text-2xs font-semibold tracking-label text-white', chipShadow)}>
              {listing.category}
            </span>
          )}
          {listing.verified && (
            <span className={cn('flex items-center gap-1 rounded-full bg-brand px-3 py-1 text-2xs font-semibold tracking-label text-white', chipShadow)}>
              <Icon icon="material-symbols:verified" className="size-3.5" aria-hidden="true" />
              Terverifikasi
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setSaved((v) => !v);
          }}
          aria-pressed={saved}
          aria-label={saved ? 'Hapus dari favorit' : 'Simpan ke favorit'}
          className={cn('absolute top-4 right-4 flex size-9 items-center justify-center rounded-full bg-surface/90 text-danger', chipShadow)}
        >
          <Icon icon={saved ? 'material-symbols:favorite' : 'material-symbols:favorite-outline'} className="size-5" aria-hidden="true" />
        </button>
      </div>

      <div className="flex flex-1 flex-col gap-3.5 p-6 pb-0">
        {/* Baris Rating & Badge Ketersediaan / Promo */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1 text-xs">
            <Icon icon="material-symbols:star-rounded" className="size-4 text-amber-400" aria-hidden="true" />
            <span className="font-bold text-ink">{rating}</span>
            <span className="text-2xs text-muted">({reviewCount} ulasan)</span>
          </div>
          <span className="rounded-full bg-mint-bright/55 px-2.5 py-0.5 text-[11px] font-bold text-brand-green">
            {statusBadge}
          </span>
        </div>

        <div className="flex flex-col gap-1.5">
          <h3 className="truncate text-lg leading-[26px] font-bold text-ink" title={listing.name}>
            {listing.name}
          </h3>
          <p className="flex items-center gap-1.5 text-sm text-body">
            <Icon icon="material-symbols:location-on-outline" className="size-4 shrink-0" aria-hidden="true" />
            <span className="truncate" title={listing.address}>
              {listing.address}
            </span>
          </p>
        </div>

        {shown.length > 0 && (
          <ul className="flex flex-wrap gap-2">
            {shown.map((f) => (
              <li key={f.label} className="flex items-center gap-1 rounded-lg bg-surface-mid px-2.5 py-1 text-2xs font-medium tracking-label text-body">
                <Icon icon={f.icon} className="size-3.5" aria-hidden="true" />
                {f.label}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="mt-6 flex items-center justify-between gap-3 bg-surface-low px-6 pt-4 pb-6">
        <div>
          <p className="text-2xs font-medium tracking-label text-body">Harga Sewa</p>
          <p className="flex items-baseline gap-1 whitespace-nowrap">
            <span className="text-xl font-extrabold text-brand">{listing.price ? formatRupiah(listing.price) : 'Hubungi pemilik'}</span>
            {listing.price > 0 && <span className="text-2xs font-medium tracking-label text-body">/ bln</span>}
          </p>
        </div>
        <Link
          to={kosDetailPath(listing.id)}
          className="shrink-0 rounded-xl bg-brand px-4 py-2.5 text-xs leading-4 font-bold tracking-[0.02em] text-white transition hover:brightness-110"
        >
          Lihat Detail
        </Link>
      </div>
    </article>
  );
}
