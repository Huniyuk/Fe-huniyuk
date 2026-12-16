import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { useQueryClient, type InfiniteData } from '@tanstack/react-query';
import { Icon } from '@iconify/react';
import { toast } from 'sonner';
import { useAuthStore } from '@/shared/stores/auth.store';
import { cn } from '@/shared/utils/cn';
import { getErrorMessage, notifyApiError } from '@/shared/utils/error-handler';
import { AppShell } from '@/features/account';
import { NotificationCard } from '@/features/notifications/components/NotificationCard';
import { NotificationFilters } from '@/features/notifications/components/NotificationFilters';
import { notificationKeys } from '@/features/notifications/api/notifications.keys';
import { GROUP_LABEL, GROUP_ORDER } from '@/features/notifications/data/notifications.data';
import { useDeleteNotification, useMarkAllNotificationsRead, useMarkNotificationRead, useNotificationList } from '@/features/notifications/hooks/useNotifications';
import type { NotificationFilters as Filters, NotificationPage } from '@/features/notifications/types/notification.type';

const DEFAULT_FILTERS: Filters = { kategori: 'semua', status: 'semua', rentang: 'semua', search: '' };
const ghostBtn =
  'flex items-center gap-2 rounded-xl border border-transparent bg-surface-mid px-4 py-2.5 text-sm font-semibold text-brand transition hover:bg-surface-high disabled:cursor-not-allowed disabled:opacity-50';

export function NotificationsView() {
  const queryClient = useQueryClient();
  const role = useAuthStore((s) => s.user?.role ?? 'penghuni_kos');
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);
  const [searchInput, setSearchInput] = useState('');
  const list = useNotificationList(filters);
  const markRead = useMarkNotificationRead();
  const markAll = useMarkAllNotificationsRead();
  const remove = useDeleteNotification();

  useEffect(() => {
    const t = setTimeout(() => setFilters((f) => (f.search === searchInput ? f : { ...f, search: searchInput })), 400);
    return () => clearTimeout(t);
  }, [searchInput]);

  const allCached = queryClient.getQueryData<InfiniteData<NotificationPage>>(notificationKeys.list(role, DEFAULT_FILTERS));
  const rawItems = useMemo(() => (list.data?.pages ?? []).flatMap((p) => p.items), [list.data]);
  const items = useMemo(() => {
    if (rawItems.length > 0 || filters.kategori === 'semua' || !allCached) return rawItems;
    const allItems = allCached.pages.flatMap((p) => p.items);
    const byCategory = allItems.filter((n) => n.category === filters.kategori);
    return byCategory.length > 0 ? byCategory : rawItems;
  }, [rawItems, filters.kategori, allCached]);

  const firstPage = list.data?.pages[0];
  const allFirstPage = allCached?.pages[0];
  const unread = firstPage?.unreadTotal ?? allFirstPage?.unreadTotal ?? 0;
  const counts = (allFirstPage?.counts && Object.keys(allFirstPage.counts).length > 1 ? allFirstPage.counts : firstPage?.counts) ?? { semua: 0 };

  const onMarkAll = () =>
    markAll.mutate(undefined, { onSuccess: () => toast.success('Semua notifikasi ditandai sudah dibaca.'), onError: notifyApiError });
  const onDelete = (id: string) => remove.mutate(id, { onSuccess: () => toast.success('Notifikasi dihapus.'), onError: notifyApiError });
  const onRead = (id: string) => markRead.mutate(id, { onError: notifyApiError });

  let body: ReactNode;
  if (list.isPending) {
    body = (
      <div role="status" aria-label="Memuat notifikasi" className="flex flex-col gap-3">
        {Array.from({ length: 4 }, (_, i) => (
          <div key={i} className="h-36 animate-pulse rounded-3xl bg-surface-mid" />
        ))}
      </div>
    );
  } else if (list.isError) {
    body = (
      <div className="flex flex-col items-center gap-3 rounded-3xl border border-line bg-white p-12 text-center">
        <Icon icon="material-symbols:cloud-off-outline" className="size-10 text-brand" aria-hidden="true" />
        <p className="font-semibold text-ink">Gagal memuat notifikasi</p>
        <p className="text-sm text-body">{getErrorMessage(list.error)}</p>
        <button type="button" onClick={() => void list.refetch()} className="text-sm font-semibold text-brand hover:underline">
          Coba Lagi
        </button>
      </div>
    );
  } else if (items.length === 0) {
    const filtered = JSON.stringify(filters) !== JSON.stringify(DEFAULT_FILTERS);
    body = (
      <div className="flex flex-col items-center gap-2 rounded-3xl border border-dashed border-line bg-white p-12 text-center">
        <Icon icon="material-symbols:notifications-off-outline" className="size-10 text-muted" aria-hidden="true" />
        <p className="font-semibold text-ink">{filtered ? 'Tidak ada notifikasi yang cocok' : 'Belum ada notifikasi'}</p>
        <p className="text-sm text-body">{filtered ? 'Ubah kategori, status, waktu, atau kata kunci pencarian.' : 'Pemberitahuan tagihan, laporan, dan info kos akan muncul di sini.'}</p>
      </div>
    );
  } else {
    body = GROUP_ORDER.map((g) => {
      const group = items.filter((n) => n.group === g);
      if (group.length === 0) return null;
      const fresh = group.filter((n) => !n.read).length;
      return (
        <section key={g} aria-labelledby={`grp-${g}`} className="flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <h2 id={`grp-${g}`} className="text-xs font-bold tracking-[0.1em] text-muted uppercase">
              {GROUP_LABEL[g]}
            </h2>
            {fresh > 0 && <span className="text-xs font-semibold text-brand">{fresh} pesan baru</span>}
            <span aria-hidden="true" className="h-px flex-1 bg-line/60" />
          </div>
          {group.map((n) => (
            <NotificationCard key={n.id} item={n} onRead={onRead} onDelete={onDelete} deleting={remove.isPending && remove.variables === n.id} />
          ))}
        </section>
      );
    });
  }

  return (
    <AppShell>
      <div className="mx-auto flex max-w-[1200px] flex-col gap-6 px-4 py-8 sm:px-6 lg:px-10 lg:py-12">
        <header className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-col gap-2">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-3xl font-extrabold text-ink sm:text-[34px]">Pusat Notifikasi</h1>
              <span
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold',
                  unread > 0 ? 'bg-mint-bright text-on-mint-bright' : 'bg-surface-mid text-muted',
                )}
                aria-live="polite"
              >
                {unread > 0 && <span className="size-1.5 rounded-full bg-brand" aria-hidden="true" />}
                {unread} Belum Dibaca
              </span>
            </div>
            <p className="max-w-[640px] text-sm leading-6 text-body">
              Kelola pemberitahuan seputar tagihan sewa, pengajuan keluhan, info kamar, dan pembaruan sistem kos Anda secara terpusat.
            </p>
          </div>
          <button type="button" onClick={onMarkAll} disabled={unread === 0 || markAll.isPending} className={ghostBtn}>
            <Icon icon="material-symbols:done-all" className="size-4" aria-hidden="true" />
            {markAll.isPending ? 'Memproses…' : 'Tandai Semua Dibaca'}
          </button>
        </header>

        <NotificationFilters
          filters={filters}
          onChange={(patch) => setFilters((f) => ({ ...f, ...patch }))}
          counts={counts}
          searchInput={searchInput}
          onSearchInput={setSearchInput}
        />

        {body}

        {list.hasNextPage && (
          <div className="flex flex-col items-center gap-2 pt-2">
            {list.isFetchNextPageError && (
              <p className="text-xs font-medium text-danger">Gagal memuat halaman berikutnya.</p>
            )}
            <button type="button" onClick={() => void list.fetchNextPage()} disabled={list.isFetchingNextPage} className={`${ghostBtn} rounded-full px-6 py-3`}>
              <Icon icon="material-symbols:history" className="size-4" aria-hidden="true" />
              {list.isFetchingNextPage ? 'Memuat…' : list.isFetchNextPageError ? 'Coba Muat Lagi' : 'Muat Notifikasi Sebelumnya'}
            </button>
          </div>
        )}
      </div>
    </AppShell>
  );
}
