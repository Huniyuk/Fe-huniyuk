import { Icon } from '@iconify/react';
import { cn } from '@/shared/utils/cn';
import { SectionCard } from '@/features/kos-detail/components/SectionCard';
import type { HouseRule, IconItem, RoomSpec, RuleTone } from '@/features/kos-detail/types/kos-detail.type';

export function KosDescription({ description }: { description: string }) {
  return (
    <SectionCard id="deskripsi" title="Tentang Kos">
      <p className="text-sm leading-6 whitespace-pre-line text-body">{description}</p>
    </SectionCard>
  );
}

export function RoomSpecs({ specs }: { specs: RoomSpec[] }) {
  return (
    <SectionCard id="spesifikasi" title="Spesifikasi Kos">
      <dl className="grid grid-cols-2 gap-3 md:grid-cols-3">
        {specs.map((s) => (
          <div key={s.label} className="flex items-center gap-2 rounded-xl bg-surface-low p-2.5">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-surface-highest/70 text-brand">
              <Icon icon={s.icon} className="size-[18px]" aria-hidden="true" />
            </span>
            <div className="flex min-w-0 flex-col">
              <dt className="text-2xs text-body">{s.label}</dt>
              <dd className="text-[13px] leading-5 font-bold tracking-[-0.01em] text-ink lg:whitespace-nowrap">{s.value}</dd>
            </div>
          </div>
        ))}
      </dl>
    </SectionCard>
  );
}

export function FacilityList({ facilities }: { facilities: IconItem[] }) {
  return (
    <SectionCard
      id="fasilitas"
      title="Fasilitas Kos"
      aside={
        facilities.length > 0 && (
          <span className="rounded-full bg-teal-50 px-2.5 py-1 text-2xs font-semibold text-brand">
            {facilities.length} Fasilitas
          </span>
        )
      }
    >
      {facilities.length === 0 ? (
        <p className="text-sm text-body">Pemilik belum menambahkan fasilitas.</p>
      ) : (
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {facilities.map((f) => (
            <li key={f.title} className="flex items-center gap-3 rounded-xl bg-surface-low px-3 py-3">
              <Icon icon={f.icon} className="size-5 shrink-0 text-brand" aria-hidden="true" />
              <span className="flex min-w-0 flex-col">
                <span className="text-xs font-semibold text-ink">{f.title}</span>
                {f.description && <span className="text-2xs text-body">{f.description}</span>}
              </span>
            </li>
          ))}
        </ul>
      )}
    </SectionCard>
  );
}

const RULE_TONE: Record<RuleTone, string> = {
  mint: 'bg-mint-bright/35 text-brand-green',
  amber: 'bg-amber-100 text-amber-800',
  red: 'bg-danger-soft text-danger',
  indigo: 'bg-surface-high text-ink',
};

export function HouseRules({ rules }: { rules: HouseRule[] }) {
  return (
    <SectionCard id="aturan" title="Aturan & Tata Tertib Hunian">
      <ul className="grid gap-x-6 gap-y-5 md:grid-cols-2">
        {rules.map((r) => (
          <li key={r.title} className="flex items-start gap-3">
            <span className={cn('flex size-8 shrink-0 items-center justify-center rounded-full', RULE_TONE[r.tone])}>
              <Icon icon={r.icon} className="size-4" aria-hidden="true" />
            </span>
            <span className="flex flex-col gap-0.5">
              <span className="text-sm font-semibold text-ink">{r.title}</span>
              <span className="text-sm leading-5 text-body">{r.description}</span>
            </span>
          </li>
        ))}
      </ul>
    </SectionCard>
  );
}
