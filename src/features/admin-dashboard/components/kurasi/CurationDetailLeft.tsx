import type { ReactNode } from 'react';
import { Icon } from '@iconify/react';
import { SafeImage } from '@/shared/components/ui/SafeImage';
import { formatRupiah } from '@/shared/utils/format-currency';
import type { KosDetailViewModel } from '@/features/admin-dashboard/api/curation-detail.mapper';

function Section({ step, title, subtitle, children }: { step: number; title: string; subtitle: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-4 rounded-2xl bg-white p-5 shadow-xs sm:p-6">
      <div className="flex items-start gap-3">
        <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-aqua text-xs font-bold text-brand">{step}</span>
        <div>
          <h2 className="text-base font-bold text-ink sm:text-lg">{title}</h2>
          <p className="text-xs text-muted">{subtitle}</p>
        </div>
      </div>
      {children}
    </section>
  );
}

function InfoBox({ label, value, icon }: { label: string; value: string | null; icon?: string }) {
  return (
    <div className="rounded-xl bg-surface-low p-3.5">
      <p className="text-[10px] font-bold tracking-wider text-muted uppercase">{label}</p>
      <p className={`mt-1 flex items-center gap-1.5 text-sm leading-snug font-bold ${value ? 'text-ink' : 'text-muted'}`}>
        {icon && <Icon icon={icon} className="size-4 shrink-0 text-brand" aria-hidden="true" />}
        <span>{value ?? 'Belum diisi'}</span>
      </p>
    </div>
  );
}

export function CurationDetailLeft({ item }: { item: KosDetailViewModel }) {
  const mapUrl = item.address ? `https://maps.google.com/maps?q=${encodeURIComponent(item.address)}&z=15&output=embed` : null;

  return (
    <div className="flex flex-col gap-6 lg:col-span-2">
      <Section step={1} title="Data Pemilik Kos" subtitle="Akun pemilik yang mengajukan properti ini.">
        <div className="grid gap-3 sm:grid-cols-3">
          <InfoBox label="Nama Pemilik" icon="material-symbols:person-outline" value={item.owner} />
          <InfoBox label="Tarif Sewa Dasar" icon="material-symbols:payments-outline" value={item.price ? `${formatRupiah(item.price)} / bulan` : null} />
          <InfoBox label="Catatan Admin Terakhir" value={item.note} />
        </div>
      </Section>

      <Section step={2} title="Informasi Properti & Lokasi" subtitle="Data yang diisi pemilik saat mendaftarkan kos.">
        <div className="grid gap-3 sm:grid-cols-3">
          <InfoBox label="Nama Listing Kos" value={item.name} />
          <InfoBox label="Jumlah Kamar" value={item.rooms != null ? `${item.rooms} kamar` : null} />
          <InfoBox label="Kategori Penghuni" icon="material-symbols:groups-outline" value={item.type} />
        </div>
        <InfoBox label="Alamat Lengkap" value={item.address} />
        {item.description && <InfoBox label="Deskripsi" value={item.description} />}

        {mapUrl && (
          <div className="flex flex-col gap-2">
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.address ?? '')}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 self-end text-xs font-semibold text-brand hover:underline"
            >
              Buka di Google Maps
              <Icon icon="material-symbols:open-in-new" className="size-3.5" aria-hidden="true" />
            </a>
            <iframe title={`Peta lokasi ${item.name}`} src={mapUrl} loading="lazy" className="h-52 w-full rounded-xl border border-line" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        )}
      </Section>

      <Section step={3} title="Foto & Kelengkapan Data" subtitle="Foto yang diunggah pemilik dan kelengkapan isian listing.">
        <ul className="grid gap-2 sm:grid-cols-2">
          {item.checklist.map((c) => (
            <li key={c.label} className="flex items-center gap-2 rounded-lg bg-surface-low px-3 py-2 text-xs font-semibold text-ink">
              <Icon
                icon={c.ok ? 'material-symbols:check-circle' : 'material-symbols:error-outline'}
                className={`size-4 shrink-0 ${c.ok ? 'text-brand-green' : 'text-danger'}`}
                aria-hidden="true"
              />
              {c.label}
            </li>
          ))}
        </ul>

        {item.photos.length ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {item.photos.map((src, i) => (
              <div key={src} className="h-28 overflow-hidden rounded-xl bg-surface-mid">
                <SafeImage
                  src={src}
                  alt={`Foto ${i + 1} ${item.name}`}
                  className="size-full object-cover"
                  fallback={
                    <div className="flex size-full items-center justify-center text-muted">
                      <Icon icon="material-symbols:broken-image-outline" className="size-7" aria-hidden="true" />
                    </div>
                  }
                />
              </div>
            ))}
          </div>
        ) : (
          <p className="rounded-xl bg-surface-low p-4 text-center text-xs text-muted">Pemilik belum mengunggah foto properti.</p>
        )}
      </Section>
    </div>
  );
}
