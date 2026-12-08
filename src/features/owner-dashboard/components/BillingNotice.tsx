import { Icon } from '@iconify/react';
import { Link } from 'react-router-dom';
import { PATHS } from '@/shared/config/paths';

export function BillingNotice({ dueCount }: { dueCount: number }) {
  return (
    <section
      aria-label="Pemberitahuan sistem tagihan"
      className="flex flex-col gap-4 rounded-2xl bg-surface-high p-6 drop-shadow-[0_1px_1px_rgba(0,0,0,0.05)] sm:flex-row sm:items-center sm:justify-between"
    >
      <div className="flex items-center gap-4">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand text-white">
          <Icon icon="material-symbols:notifications-active-outline" className="size-6" aria-hidden="true" />
        </span>
        <div>
          <p className="text-2xs font-bold tracking-eyebrow text-brand uppercase">Pemberitahuan Sistem Tagihan</p>
          <p className="pt-0.5 text-sm text-ink">
            <b>{dueCount} Penghuni</b> memiliki tagihan jatuh tempo dalam 3 hari ke depan. Kirim pengingat otomatis telah
            diaktifkan via WhatsApp &amp; Aplikasi.
          </p>
        </div>
      </div>
      <Link
        to={PATHS.notifications}
        className="flex shrink-0 items-center justify-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-xs leading-4 font-bold tracking-[0.02em] text-white transition hover:brightness-110"
      >
        Buka Notifikasi Tagihan
        <Icon icon="material-symbols:chevron-right" className="size-4" aria-hidden="true" />
      </Link>
    </section>
  );
}
