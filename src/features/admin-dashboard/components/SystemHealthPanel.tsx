import { Icon } from '@iconify/react';
import { cn } from '@/shared/utils/cn';
import { AdminPanel, PanelHeader } from '@/features/admin-dashboard/components/AdminPanel';
import { services, tickets } from '@/features/admin-dashboard/data/admin-dashboard.mock';

export function SystemHealthPanel() {
  const allHealthy = services.every((s) => s.healthy || s.status.includes('Stabil'));

  return (
    <AdminPanel id="sistem">
      <PanelHeader
        id="sistem-title"
        icon="material-symbols:health-and-safety-outline"
        title="Kesehatan Sistem & Tiket"
        action={
          <span
            className={cn('mt-1.5 block size-2.5 rounded-full', allHealthy ? 'bg-brand-green' : 'bg-danger')}
            role="img"
            aria-label={allHealthy ? 'Semua sistem normal' : 'Ada gangguan sistem'}
          />
        }
      />

      <ul className="flex flex-col gap-1 rounded-lg bg-surface-low p-2">
        {services.map((s) => (
          <li key={s.name} className="flex items-center justify-between gap-3 px-1.5 py-1.5">
            <span className="flex items-center gap-2.5 text-sm text-ink">
              <span className="size-2 rounded-full bg-brand-green" aria-hidden="true" />
              {s.name}
            </span>
            <span className={cn('text-2xs', s.healthy ? 'font-semibold text-brand-green' : 'text-body')}>{s.status}</span>
          </li>
        ))}
      </ul>

      <div className="flex flex-col gap-2">
        <p className="text-2xs font-medium tracking-eyebrow text-body uppercase">Tiket Aktif Perlu Respon</p>
        <ul className="flex flex-col gap-2">
          {tickets.map((t) => (
            <li key={t.id} className="flex flex-col gap-1.5 rounded-lg bg-surface-mid p-2">
              <div className="flex items-center justify-between">
                <span className={cn('rounded-sm px-1.5 py-1 text-2xs font-semibold text-white', t.priority === 'HIGH' ? 'bg-danger' : 'bg-sage')}>
                  {t.priority}
                </span>
                <span className="text-2xs text-muted">{t.id}</span>
              </div>
              <h3 className="text-sm font-semibold text-ink">{t.title}</h3>
              <p className="flex items-center gap-1 text-2xs text-body">
                <Icon icon={t.icon} className="size-3.5" aria-hidden="true" />
                {t.status}
              </p>
            </li>
          ))}
        </ul>
      </div>

      <a href="#" className="flex items-center justify-center gap-2 rounded-lg bg-surface-mid py-2.5 text-xs font-medium text-ink transition hover:bg-surface-high">
        <Icon icon="material-symbols:terminal" className="size-4" aria-hidden="true" />
        Lihat Tiket Kendala Teknis &amp; Log Server
      </a>
    </AdminPanel>
  );
}
