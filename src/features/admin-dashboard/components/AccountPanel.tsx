import { Icon } from '@iconify/react';
import { cn } from '@/shared/utils/cn';
import { AdminPanel, PanelHeader } from '@/features/admin-dashboard/components/AdminPanel';
import { userBreakdown } from '@/features/admin-dashboard/data/admin-dashboard.mock';
import type { UserBreakdown } from '@/features/admin-dashboard/types/admin-dashboard.type';

const TONE: Record<UserBreakdown['tone'], { row: string; dot: string; label: string; note: string }> = {
  green: { row: 'bg-surface-low', dot: 'bg-brand-green', label: 'text-ink', note: 'text-brand-green' },
  brand: { row: 'bg-surface-low', dot: 'bg-brand', label: 'text-ink', note: 'text-brand' },
  danger: { row: 'bg-danger-soft/40', dot: 'bg-danger', label: 'text-danger', note: 'text-danger' },
};

export function AccountPanel() {
  return (
    <AdminPanel id="akun">
      <PanelHeader
        id="akun-title"
        icon="material-symbols:manage-accounts-outline"
        title="Kelola Akun & Pengguna"
        action={
          <button type="button" aria-label="Pengaturan filter" className="flex size-7 items-center justify-center rounded-md bg-surface-high text-body hover:bg-surface-highest">
            <Icon icon="material-symbols:tune" className="size-4" aria-hidden="true" />
          </button>
        }
      />

      <ul className="flex flex-col gap-1.5">
        {userBreakdown.map((u) => {
          const t = TONE[u.tone];
          return (
            <li key={u.label} className={cn('flex items-center justify-between gap-3 rounded-lg px-3 py-2', t.row)}>
              <span className={cn('flex items-center gap-2.5 text-sm font-semibold', t.label)}>
                <span className={cn('size-2 rounded-full', t.dot)} aria-hidden="true" />
                {u.label}
              </span>
              <span className="flex flex-col items-end">
                <span className={cn('text-sm font-bold', u.tone === 'danger' ? 'text-danger' : 'text-ink')}>{u.value}</span>
                <span className={cn('text-2xs font-medium', t.note)}>{u.note}</span>
              </span>
            </li>
          );
        })}
      </ul>

      <label className="flex flex-col gap-1.5">
        <span className="text-2xs font-medium tracking-label text-body">Pencarian Cepat Akun</span>
        <span className="relative">
          <Icon icon="material-symbols:search" className="pointer-events-none absolute top-1/2 left-3 size-5 -translate-y-1/2 text-muted" aria-hidden="true" />
          <input
            type="search"
            placeholder="Cari email, no WhatsApp, nama..."
            className="w-full rounded-lg bg-surface-low py-2.5 pr-3 pl-10 text-sm text-ink outline-none placeholder:text-muted focus:ring-2 focus:ring-brand/30"
          />
        </span>
      </label>

      <div className="flex flex-col gap-2">
        <a href="#" className="rounded-lg bg-aqua py-2.5 text-center text-xs font-semibold text-on-aqua transition hover:brightness-95">
          Buka Direktori Pengguna
        </a>
        <a href="#" className="rounded-lg bg-surface-high py-2.5 text-center text-xs font-medium text-ink transition hover:bg-surface-highest">
          Kelola Hak Akses Admin
        </a>
      </div>
    </AdminPanel>
  );
}
