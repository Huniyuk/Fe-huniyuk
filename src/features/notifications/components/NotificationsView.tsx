import { useEffect, useMemo, useState } from 'react';
import { Icon } from '@iconify/react';
import { toast } from 'sonner';
import { AppShell } from '@/features/account';
import { NotificationCard } from '@/features/notifications/components/NotificationCard';
import { NotificationFilters, type CategoryFilter, type StatusFilter } from '@/features/notifications/components/NotificationFilters';
import { FILTER_CATEGORIES, GROUP_LABEL, notifications as seed, type NotificationGroup } from '@/features/notifications/data/notifications.data';

const GROUPS: NotificationGroup[] = ['today', 'yesterday', 'week'];

export function NotificationsView() {
  const [items, setItems] = useState(seed);
  const [category, setCategory] = useState<CategoryFilter>('all');
  const [status, setStatus] = useState<StatusFilter>('all');
  const [query, setQuery] = useState('');

  useEffect(() => {
    document.title = 'Pusat Notifikasi | HuniYuk';
  }, []);

  const unread = items.filter((n) => !n.read).length;

  const counts = useMemo(() => {
    const c = { all: items.length } as Record<CategoryFilter, number>;
    for (const cat of [...FILTER_CATEGORIES, 'security' as const]) c[cat] = items.filter((n) => n.category === cat).length;
    return c;
  }, [items]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter(
      (n) =>
        (category === 'all' || n.category === category) &&
        (status === 'all' || (status === 'unread' ? !n.read : n.read)) &&
        (!q || `${n.title} ${n.body} ${n.tag}`.toLowerCase().includes(q)),
    );
  }, [items, category, status, query]);

  const markRead = (id: string) => setItems((list) => list.map((n) => (n.id === id ? { ...n, read: true } : n)));
  const markAll = () => {
    setItems((list) => list.map((n) => ({ ...n, read: true })));
    toast.success('Semua notifikasi ditandai sudah dibaca.');
  };

  return (
    <AppShell>
      <div className="mx-auto flex max-w-[1200px] flex-col gap-6 px-4 py-8 sm:px-6 lg:px-10 lg:py-12">
        <header className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-col gap-2">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-3xl font-extrabold text-ink sm:text-[34px]">Pusat Notifikasi</h1>
              <span className="rounded-full bg-danger px-3 py-1 text-xs font-bold text-white shadow-sm" aria-live="polite">
                {unread} Belum Dibaca
              </span>
            </div>
            <p className="max-w-[640px] text-sm leading-6 text-body">
              Kelola pemberitahuan seputar tagihan sewa, pengajuan keluhan, info kamar, dan pembaruan sistem kos Anda secara terpusat.
            </p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={markAll}
              disabled={unread === 0}
              className="flex items-center gap-2 rounded-xl border border-line bg-white px-4 py-2.5 text-sm font-semibold text-ink transition hover:border-brand hover:text-brand disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Icon icon="material-symbols:done-all" className="size-4" aria-hidden="true" />
              Tandai Semua Dibaca
            </button>
          </div>
        </header>

        <NotificationFilters category={category} onCategory={setCategory} counts={counts} query={query} onQuery={setQuery} status={status} onStatus={setStatus} />

        {visible.length === 0 ? (
          <div className="flex flex-col items-center gap-2 rounded-3xl border border-dashed border-line bg-white p-12 text-center">
            <Icon icon="material-symbols:notifications-off-outline" className="size-10 text-muted" aria-hidden="true" />
            <p className="font-semibold text-ink">Tidak ada notifikasi yang cocok</p>
            <p className="text-sm text-body">Ubah kategori, status, atau kata kunci pencarian.</p>
          </div>
        ) : (
          GROUPS.map((g) => {
            const list = visible.filter((n) => n.group === g);
            if (list.length === 0) return null;
            const fresh = list.filter((n) => !n.read).length;
            return (
              <section key={g} aria-labelledby={`grp-${g}`} className="flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <h2 id={`grp-${g}`} className="text-xs font-bold tracking-[0.1em] text-muted uppercase">
                    {GROUP_LABEL[g]}
                  </h2>
                  {fresh > 0 && <span className="text-xs font-semibold text-brand">{fresh} pesan baru</span>}
                  <span aria-hidden="true" className="h-px flex-1 bg-line/60" />
                </div>
                {list.map((n) => (
                  <NotificationCard key={n.id} item={n} onRead={markRead} />
                ))}
              </section>
            );
          })
        )}

        <div className="flex justify-center pt-2">
          <button
            type="button"
            onClick={() => toast.info('Tidak ada notifikasi lebih lama dari 30 hari terakhir.')}
            className="flex items-center gap-2 rounded-full border border-line bg-white px-6 py-3 text-sm font-semibold text-ink transition hover:border-brand hover:text-brand"
          >
            <Icon icon="material-symbols:history" className="size-4" aria-hidden="true" />
            Muat Notifikasi Sebelumnya
          </button>
        </div>
      </div>
    </AppShell>
  );
}
