import { useState } from 'react';
import { Icon } from '@iconify/react';
import { AppShell } from '@/features/account';
import { Breadcrumb } from '@/shared/components/layout/Breadcrumb';
import { Pagination } from '@/shared/components/ui/Pagination';
import { PATHS } from '@/shared/config/paths';
import { useAdminUsers } from '@/features/admin-dashboard/hooks/useAdminUsers';
import { UserDetailModal } from '@/features/admin-dashboard/components/users/UserDetailModal';
import { UserRow } from '@/features/admin-dashboard/components/users/UserRow';
import { UsersToolbar } from '@/features/admin-dashboard/components/users/UsersToolbar';
import type { AdminUserRowData } from '@/features/admin-dashboard/types/admin-users.type';

const n = (v: number) => v.toLocaleString('id-ID');

export function AdminUsersView() {
  const { rows, totalFiltered, counts, filters, updateFilter, page, pageSize, totalPages, setPage, isLoading, refetch } = useAdminUsers();
  const [selectedUser, setSelectedUser] = useState<AdminUserRowData | null>(null);

  const stats = [
    { title: 'Penyewa', value: counts.penyewa, unit: 'akun penyewa', description: 'Akun dengan peran penghuni kos.' },
    { title: 'Pemilik Kos', value: counts.pemilik, unit: 'akun pemilik', description: 'Akun dengan peran pemilik kos (mitra).' },
    { title: 'Total Akun', value: counts.semua, unit: 'akun terdaftar', description: 'Seluruh akun di platform HuniYuk, termasuk admin.' },
  ];

  const start = totalFiltered === 0 ? 0 : (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, totalFiltered);

  return (
    <AppShell>
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <Breadcrumb items={[{ label: 'Dashboard', to: PATHS.admin }, { label: 'Kelola Akun & Pengguna' }]} />

        <div className="flex items-start gap-4">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-brand/12 text-brand">
            <Icon icon="material-symbols:manage-accounts-outline" className="size-6" aria-hidden="true" />
          </span>
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-2xl font-extrabold tracking-tight text-ink sm:text-[28px]">Kelola Akun &amp; Pengguna</h1>
              <span className="rounded-full bg-brand/10 px-3 py-0.5 text-[11px] font-bold tracking-wide text-brand uppercase">{n(counts.semua)} Total Akun</span>
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-body">Direktori seluruh akun pengguna HuniYuk: penyewa, pemilik kos, dan tim admin.</p>
          </div>
        </div>

        <section className="grid gap-4 md:grid-cols-3">
          {stats.map((s) => (
            <div key={s.title} className="flex flex-col justify-between rounded-2xl bg-white p-5 shadow-xs">
              <p className="flex items-center gap-2 text-xs font-semibold text-body">
                <span className="size-2 rounded-full bg-brand" />
                {s.title}
              </p>
              <p className="mt-4 flex items-baseline gap-2">
                <span className="text-3xl font-extrabold tracking-tight text-ink">{n(s.value)}</span>
                <span className="text-xs font-medium text-muted">{s.unit}</span>
              </p>
              <p className="mt-3 text-xs leading-relaxed text-muted">{s.description}</p>
            </div>
          ))}
        </section>

        <UsersToolbar filters={filters} counts={counts} onChange={updateFilter} />

        <section className="overflow-hidden rounded-2xl bg-white shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line/80 px-5 py-4">
            <h2 className="text-sm font-extrabold text-ink">Direktori Pengguna Terdaftar</h2>
            <button type="button" onClick={refetch} aria-label="Muat ulang data" className="flex size-8 items-center justify-center rounded-lg border border-line text-body transition hover:bg-surface-mid">
              <Icon icon="material-symbols:refresh" className="size-4" aria-hidden="true" />
            </button>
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
                  <th className="px-4 py-3.5 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {isLoading ? (
                  Array.from({ length: 4 }, (_, i) => (
                    <tr key={i} className="border-b border-line/60">
                      <td colSpan={6} className="px-5 py-4">
                        <div className="h-10 animate-pulse rounded-xl bg-surface-mid" />
                      </td>
                    </tr>
                  ))
                ) : rows.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-5 py-12 text-center text-sm text-muted">
                      Tidak ada pengguna yang sesuai dengan filter pencarian.
                    </td>
                  </tr>
                ) : (
                  rows.map((user) => <UserRow key={user.id} user={user} onSelect={setSelectedUser} />)
                )}
              </tbody>
            </table>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line/80 px-5 py-3.5">
            <p className="text-xs text-muted">
              Menampilkan <strong className="font-bold text-ink">{start} - {end}</strong> dari <strong className="font-bold text-ink">{n(totalFiltered)}</strong> akun
            </p>
            <Pagination page={page} lastPage={totalPages} onChange={setPage} label="Halaman pengguna" />
          </div>
        </section>
      </div>
      <UserDetailModal user={selectedUser} onClose={() => setSelectedUser(null)} />
    </AppShell>
  );
}
