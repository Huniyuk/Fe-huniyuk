import { useEffect, useState } from 'react';
import { Icon } from '@iconify/react';
import { cn } from '@/shared/utils/cn';
import { AdminFilterModalShell } from '@/features/admin-dashboard/components/filters/AdminFilterModalShell';
import type { AdminUserFilters, UserRoleKey } from '@/features/admin-dashboard/types/admin-users.type';

const ROLE_OPTIONS: { value: UserRoleKey; label: string }[] = [
  { value: 'semua', label: 'Semua Pengguna' },
  { value: 'pemilik', label: 'Pemilik Kos' },
  { value: 'penyewa', label: 'Penghuni Kos' },
  { value: 'calon_pemilik', label: 'Calon Pemilik' },
  { value: 'admin', label: 'Tim Admin' },
];

const TIME_OPTIONS: { value: AdminUserFilters['timeRange']; label: string }[] = [
  { value: 'all', label: 'Semua Waktu' },
  { value: 'today', label: 'Hari ini' },
  { value: '7d', label: '7 hari terakhir' },
  { value: '30d', label: '30 hari terakhir' },
];

interface UserFilterModalProps {
  open: boolean;
  filters: AdminUserFilters;
  onClose: () => void;
  onApply: (next: Pick<AdminUserFilters, 'roleSelect' | 'timeRange' | 'joinedDate'>) => void;
}

export function UserFilterModal({ open, filters, onClose, onApply }: UserFilterModalProps) {
  const activeInitialRole = filters.tab !== 'semua' ? filters.tab : filters.roleSelect;
  const [role, setRole] = useState<UserRoleKey>(activeInitialRole);
  const [timeRange, setTimeRange] = useState<AdminUserFilters['timeRange']>(filters.timeRange);

  useEffect(() => {
    if (!open) return;
    setRole(filters.tab !== 'semua' ? filters.tab : filters.roleSelect);
    setTimeRange(filters.timeRange);
  }, [open, filters]);

  const handleResetAll = () => {
    setRole('semua');
    setTimeRange('all');
  };

  const handleApply = () => {
    onApply({ roleSelect: role, timeRange, joinedDate: '' });
    onClose();
  };

  return (
    <AdminFilterModalShell
      open={open}
      badgeText="Kelola Akun & Pengguna"
      title="Filter Pengguna"
      subtitle="Saring data pengguna berdasarkan peran dan status akun."
      onClose={onClose}
      onApply={handleApply}
    >
      <div className="flex flex-col gap-5">
        {/* Peran Pengguna */}
        <div>
          <label htmlFor="user-filter-role" className="block text-sm font-bold text-[#1E293B]">
            Peran Pengguna <span className="text-rose-500">*</span>
          </label>
          <div className="relative mt-2">
            <select
              id="user-filter-role"
              value={role}
              onChange={(e) => setRole(e.target.value as UserRoleKey)}
              className={cn(
                'w-full appearance-none rounded-xl border border-slate-300 bg-white py-3 pr-10 pl-4 text-xs font-medium outline-none transition focus:border-[#0D9488] focus:ring-2 focus:ring-[#0D9488]/20',
                role !== 'semua' ? 'text-[#1E293B]' : 'text-slate-400',
              )}
            >
              {ROLE_OPTIONS.map((item) => (
                <option key={item.value} value={item.value} className="text-[#1E293B]">
                  {item.label}
                </option>
              ))}
            </select>
            <Icon
              icon="material-symbols:keyboard-arrow-down"
              className="pointer-events-none absolute top-1/2 right-3.5 size-5 -translate-y-1/2 text-slate-500"
            />
          </div>
        </div>

        {/* Waktu Bergabung */}
        <div>
          <label htmlFor="user-filter-time" className="block text-sm font-bold text-[#1E293B]">
            Waktu Bergabung <span className="text-rose-500">*</span>
          </label>
          <div className="relative mt-2">
            <select
              id="user-filter-time"
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value as AdminUserFilters['timeRange'])}
              className={cn(
                'w-full appearance-none rounded-xl border border-slate-300 bg-white py-3 pr-10 pl-4 text-xs font-medium outline-none transition focus:border-[#0D9488] focus:ring-2 focus:ring-[#0D9488]/20',
                timeRange !== 'all' ? 'text-[#1E293B]' : 'text-slate-400',
              )}
            >
              {TIME_OPTIONS.map((item) => (
                <option key={item.value} value={item.value} className="text-[#1E293B]">
                  {item.label}
                </option>
              ))}
            </select>
            <Icon
              icon="material-symbols:keyboard-arrow-down"
              className="pointer-events-none absolute top-1/2 right-3.5 size-5 -translate-y-1/2 text-slate-500"
            />
          </div>
        </div>

        {/* Reset Semua */}
        <div>
          <button
            type="button"
            onClick={handleResetAll}
            className="text-xs font-semibold text-[#0D9488] transition hover:text-[#0F766E] hover:underline"
          >
            Reset Semua
          </button>
        </div>
      </div>
    </AdminFilterModalShell>
  );
}