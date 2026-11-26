import { Icon } from '@iconify/react';
import { AppShell } from '@/features/account';
import { Breadcrumb } from '@/shared/components/layout/Breadcrumb';
import { PATHS } from '@/shared/config/paths';
import { useAdminUsers } from '@/features/admin-dashboard/hooks/useAdminUsers';
import { UserRow } from '@/features/admin-dashboard/components/users/UserRow';
import type { AdminUserFilters, UserRoleKey } from '@/features/admin-dashboard/types/admin-users.type';

export function AdminUsersView() {
  const { rows, totalFiltered, counts, filters, updateFilter, page, pageSize, totalPages, setPage, isLoading, refetch } = useAdminUsers();

  const tabs: { key: UserRoleKey; label: string; count: number }[] = [
    { key: 'semua', label: 'Semua Akun', count: counts.semua },
    { key: 'penyewa', label: 'Penyewa', count: counts.penyewa },
    { key: 'pemilik', label: 'Pemilik Kos / Mitra', count: counts.pemilik },
    { key: 'calon_pemilik', label: 'Mitra Baru Onboarding', count: counts.calon_pemilik },
    { key: 'admin', label: 'Tim Admin & Operator', count: counts.admin },
  ];

  const stats = [
    {
      title: 'Penyewa Aktif',
      badge: '+84 hari ini',
      value: counts.penyewa.toLocaleString('id-ID'),
      unit: 'penghuni aktif',
      description: 'Akun penyewa terverifikasi aktif bertransaksi dan menempati kos di seluruh kota operasional.',
    },
    {
      title: 'Pemilik Kos Terdaftar',
      badge: '+12 minggu ini',
      value: counts.pemilik.toLocaleString('id-ID'),
      unit: 'juragan mitra',
      description: 'Juragan kos terverifikasi dengan listing aktif dan terintegrasi sistem billing otomatis.',
    },
    {
      title: 'Total semua akun',
      badge: '+18 minggu ini',
      value: counts.semua.toLocaleString('id-ID'),
      unit: 'Total akun',
      description: 'Juragan kos baru yang telah lulus verifikasi berkas dan siap mempublikasikan kamar kos.',
    },
  ];

  const startEntry = totalFiltered === 0 ? 0 : (page - 1) * pageSize + 1;
  const endEntry = Math.min(page * pageSize, totalFiltered);

  return (
    <AppShell>
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <Breadcrumb items={[{ label: 'Dashboard', to: PATHS.admin }, { label: 'Kelola Akun & Pengguna' }]} />

        {/* Page Header */}
        <div className="flex items-start gap-4">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-brand/12 text-brand">
            <Icon icon="material-symbols:manage-accounts-outline" className="size-6" />
          </div>
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-2xl font-extrabold tracking-tight text-ink sm:text-[28px]">Kelola Akun &amp; Pengguna</h1>
              <span className="rounded-full bg-brand/10 px-3 py-0.5 text-[11px] font-bold tracking-wide text-brand uppercase">
                {counts.semua.toLocaleString('id-ID')} TOTAL AKUN
              </span>
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-body">
              Pusat kontrol dan direktori seluruh akun pengguna platform HuniYuk. Kelola data penyewa aktif, verifikasi kepemilikan juragan kos, penanganan fraud akun, dan hak akses staf pengelola.
            </p>
          </div>
        </div>

        {/* 3 Summary Stat Cards */}
        <section className="grid gap-4 md:grid-cols-3">
          {stats.map((stat) => (
            <div key={stat.title} className="flex flex-col justify-between rounded-2xl bg-white p-5 shadow-xs">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-body">
                    <span className="size-2 rounded-full bg-brand" />
                    <span>{stat.title}</span>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100/80 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">
                    <Icon icon="material-symbols:trending-up" className="size-3.5" />
                    {stat.badge}
                  </span>
                </div>

                <div className="mt-4 flex items-baseline gap-2">
                  <span className="text-3xl font-extrabold tracking-tight text-ink">{stat.value}</span>
                  <span className="text-xs font-medium text-muted">{stat.unit}</span>
                </div>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-muted">{stat.description}</p>
            </div>
          ))}
        </section>

        {/* Search & Filter Container */}
        <section className="flex flex-col gap-4 rounded-2xl bg-white p-4 shadow-xs sm:p-5">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            <div className="relative flex-1">
              <Icon icon="material-symbols:search" className="pointer-events-none absolute top-1/2 left-3.5 size-4.5 -translate-y-1/2 text-muted" />
              <input
                type="text"
                value={filters.query}
                onChange={(e) => updateFilter('query', e.target.value)}
                placeholder="Cari email, no WhatsApp, nama, atau ID Pengguna..."
                className="w-full rounded-xl border border-line bg-surface-mid/50 py-2.5 pr-9 pl-10 text-sm text-ink placeholder:text-muted focus:border-brand focus:bg-white focus:outline-none"
              />
              {filters.query && (
                <button
                  type="button"
                  onClick={() => updateFilter('query', '')}
                  className="absolute top-1/2 right-3 -translate-y-1/2 text-muted hover:text-ink"
                  aria-label="Hapus pencarian"
                >
                  <Icon icon="material-symbols:close" className="size-4" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <div className="relative">
                <Icon icon="material-symbols:badge-outline" className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-brand" />
                <select
                  value={filters.roleSelect}
                  onChange={(e) => updateFilter('roleSelect', e.target.value as UserRoleKey)}
                  className="appearance-none rounded-xl border border-line bg-surface-mid/40 py-2.5 pr-8 pl-9 text-xs font-semibold text-ink focus:border-brand focus:bg-white focus:outline-none"
                >
                  <option value="semua">Peran: Semua Tipe</option>
                  <option value="penyewa">Peran: Penyewa</option>
                  <option value="pemilik">Peran: Pemilik Kos</option>
                  <option value="calon_pemilik">Peran: Calon Pemilik</option>
                  <option value="admin">Peran: Tim Admin</option>
                </select>
                <Icon icon="material-symbols:keyboard-arrow-down" className="pointer-events-none absolute top-1/2 right-2.5 size-4 -translate-y-1/2 text-muted" />
              </div>

              <div className="relative">
                <Icon icon="material-symbols:calendar-today-outline" className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-brand" />
                <select
                  value={filters.timeRange}
                  onChange={(e) => updateFilter('timeRange', e.target.value as AdminUserFilters['timeRange'])}
                  className="appearance-none rounded-xl border border-line bg-surface-mid/40 py-2.5 pr-8 pl-9 text-xs font-semibold text-ink focus:border-brand focus:bg-white focus:outline-none"
                >
                  <option value="all">Semua Waktu</option>
                  <option value="today">Hari Ini</option>
                  <option value="7d">7 Hari Terakhir</option>
                  <option value="30d">30 Hari Terakhir</option>
                </select>
                <Icon icon="material-symbols:keyboard-arrow-down" className="pointer-events-none absolute top-1/2 right-2.5 size-4 -translate-y-1/2 text-muted" />
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {tabs.map((tab) => {
              const active = filters.tab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => updateFilter('tab', tab.key)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    active ? 'bg-brand text-white shadow-xs' : 'bg-surface-mid/70 text-body hover:bg-surface-mid'
                  }`}
                >
                  {tab.label} ({tab.count.toLocaleString('id-ID')})
                </button>
              );
            })}
          </div>
        </section>

        {/* Directory Table Card */}
        <section className="overflow-hidden rounded-2xl bg-white shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line/80 px-5 py-4">
            <div className="flex items-baseline gap-2">
              <h2 className="text-sm font-extrabold text-ink">Direktori Pengguna Terdaftar</h2>
              <span className="text-xs text-muted">(Menampilkan {rows.length} entri terbaru)</span>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={refetch}
                title="Muat ulang data"
                className="flex size-8 items-center justify-center rounded-lg border border-line text-body transition hover:bg-surface-mid"
              >
                <Icon icon="material-symbols:refresh" className="size-4" />
              </button>
              <button
                type="button"
                title="Atur kolom"
                className="flex size-8 items-center justify-center rounded-lg border border-line text-body transition hover:bg-surface-mid"
              >
                <Icon icon="material-symbols:view-column-outline" className="size-4" />
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] border-collapse text-left">
              <thead>
                <tr className="border-b border-line/80 bg-surface-mid/35 text-[11px] font-bold tracking-wider text-muted uppercase">
                  <th className="px-5 py-3.5">Pengguna</th>
                  <th className="px-4 py-3.5">Nomor Kontak / WhatsApp</th>
                  <th className="px-4 py-3.5">Alamat Email</th>
                  <th className="px-4 py-3.5">Info Terkait</th>
                  <th className="px-5 py-3.5">Tanggal Gabung</th>
                </tr>
              </thead>
              <tbody>
                {isLoading ? (
                  Array.from({ length: 4 }).map((_, i) => (
                    <tr key={i} className="border-b border-line/60">
                      <td colSpan={5} className="px-5 py-4">
                        <div className="h-10 animate-pulse rounded-xl bg-surface-mid" />
                      </td>
                    </tr>
                  ))
                ) : rows.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-5 py-12 text-center text-sm text-muted">
                      Tidak ada pengguna yang sesuai dengan filter pencarian.
                    </td>
                  </tr>
                ) : (
                  rows.map((user) => <UserRow key={user.id} user={user} />)
                )}
              </tbody>
            </table>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line/80 px-5 py-3.5">
            <p className="text-xs text-muted">
              Menampilkan <strong className="font-bold text-ink">{startEntry} - {endEntry}</strong> dari{' '}
              <strong className="font-bold text-ink">{totalFiltered.toLocaleString('id-ID')}</strong> total akun
            </p>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="flex size-8 items-center justify-center rounded-lg border border-line text-body transition hover:bg-surface-mid disabled:opacity-40"
              >
                <Icon icon="material-symbols:chevron-left" className="size-4" />
              </button>

              {Array.from({ length: totalPages }).slice(0, 5).map((_, idx) => {
                const pageNum = idx + 1;
                const active = pageNum === page;
                return (
                  <button
                    key={pageNum}
                    type="button"
                    onClick={() => setPage(pageNum)}
                    className={`flex size-8 items-center justify-center rounded-lg text-xs font-bold transition ${
                      active ? 'bg-brand text-white' : 'border border-line text-body hover:bg-surface-mid'
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}

              <button
                type="button"
                disabled={page >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="flex size-8 items-center justify-center rounded-lg border border-line text-body transition hover:bg-surface-mid disabled:opacity-40"
              >
                <Icon icon="material-symbols:chevron-right" className="size-4" />
              </button>
            </div>
          </div>
        </section>
      </div>
    </AppShell>
  );
}