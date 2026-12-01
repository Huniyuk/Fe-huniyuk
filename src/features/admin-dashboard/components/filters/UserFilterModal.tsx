import { useEffect, useRef, useState } from 'react';
import { Icon } from '@iconify/react';
import { cn } from '@/shared/utils/cn';
import { AdminFilterModalShell } from '@/features/admin-dashboard/components/filters/AdminFilterModalShell';
import type { AdminUserFilters, UserRoleKey } from '@/features/admin-dashboard/types/admin-users.type';

const ROLE_PILLS: { value: UserRoleKey; label: string }[] = [
  { value: 'semua', label: 'Semua' },
  { value: 'pemilik', label: 'Pemilik Kos' },
  { value: 'penyewa', label: 'Penghuni Kos' },
  { value: 'calon_pemilik', label: 'Calon Pemilik' },
];

const TIME_PILLS: { value: AdminUserFilters['timeRange']; label: string }[] = [
  { value: 'all', label: 'Semua' },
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

function formatDateLabel(dateStr: string): string {
  if (!dateStr) return 'Pilih tanggal';
  const [y, m, d] = dateStr.split('-').map(Number);
  if (!y || !m || !d) return dateStr;
  return new Date(y, m - 1, d).toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function UserFilterModal({ open, filters, onClose, onApply }: UserFilterModalProps) {
  const activeInitialRole = filters.tab !== 'semua' ? filters.tab : filters.roleSelect;
  const [role, setRole] = useState<UserRoleKey>(activeInitialRole);
  const [timeRange, setTimeRange] = useState<AdminUserFilters['timeRange']>(filters.timeRange);
  const [joinedDate, setJoinedDate] = useState<string>(filters.joinedDate);
  const dateInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    setRole(filters.tab !== 'semua' ? filters.tab : filters.roleSelect);
    setTimeRange(filters.timeRange);
    setJoinedDate(filters.joinedDate);
  }, [open, filters]);

  const handleApply = () => {
    onApply({ roleSelect: role, timeRange, joinedDate });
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
          <p className="text-sm font-bold text-[#1E293B]">
            Peran Pengguna <span className="text-rose-500">*</span>
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {ROLE_PILLS.map((item) => {
              const active = role === item.value;
              return (
                <button
                  key={item.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setRole(item.value)}
                  className={cn(
                    'rounded-full px-4 py-2 text-xs font-semibold transition',
                    active
                      ? 'bg-[#0D9488] text-white shadow-xs'
                      : 'bg-[#F1F5F9] text-[#475569] hover:bg-slate-200/80',
                  )}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Waktu Bergabung */}
        <div>
          <p className="text-sm font-bold text-[#1E293B]">
            Waktu Bergabung <span className="text-rose-500">*</span>
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {TIME_PILLS.map((item) => {
              const active = !joinedDate && timeRange === item.value;
              return (
                <button
                  key={item.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setTimeRange(item.value);
                    setJoinedDate('');
                  }}
                  className={cn(
                    'rounded-full px-4 py-2 text-xs font-semibold transition',
                    active
                      ? 'bg-[#0D9488] text-white shadow-xs'
                      : 'bg-[#F1F5F9] text-[#475569] hover:bg-slate-200/80',
                  )}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Pemilih Tanggal */}
          <div className="mt-3 flex items-center gap-2">
            <div className="relative inline-block">
              <button
                type="button"
                onClick={() => {
                  const el = dateInputRef.current;
                  if (!el) return;
                  if ('showPicker' in el && typeof el.showPicker === 'function') {
                    el.showPicker();
                  } else {
                    el.focus();
                    el.click();
                  }
                }}
                className={cn(
                  'inline-flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-xs font-medium transition',
                  joinedDate
                    ? 'border-[#0D9488] bg-[#F0FDFA] text-[#0F766E]'
                    : 'border-slate-300 bg-white text-slate-400 hover:border-slate-400',
                )}
              >
                <Icon
                  icon="material-symbols:calendar-today-outline"
                  className={cn('size-4', joinedDate ? 'text-[#0D9488]' : 'text-slate-400')}
                />
                <span>{formatDateLabel(joinedDate)}</span>
                <Icon icon="material-symbols:keyboard-arrow-down" className="size-4 text-slate-500" />
              </button>
              <input
                ref={dateInputRef}
                type="date"
                value={joinedDate}
                onChange={(e) => {
                  setJoinedDate(e.target.value);
                  if (e.target.value) setTimeRange('all');
                }}
                aria-label="Pilih tanggal bergabung"
                className="pointer-events-none absolute inset-0 opacity-0"
              />
            </div>

            {joinedDate && (
              <button
                type="button"
                onClick={() => setJoinedDate('')}
                className="text-xs font-semibold text-[#0D9488] hover:underline"
              >
                Reset tanggal
              </button>
            )}
          </div>
        </div>
      </div>
    </AdminFilterModalShell>
  );
}