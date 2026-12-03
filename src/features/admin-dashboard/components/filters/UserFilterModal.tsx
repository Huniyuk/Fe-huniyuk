import { useState } from 'react';
import { FilterResetButton, FilterSelectField } from '@/shared/components/ui/FilterSelectField';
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
        <FilterSelectField id="user-filter-role" label="Peran Pengguna" value={role} options={ROLE_OPTIONS} emptyValue="semua" onChange={setRole} />
        <FilterSelectField id="user-filter-time" label="Waktu Bergabung" value={timeRange} options={TIME_OPTIONS} emptyValue="all" onChange={setTimeRange} />
        <FilterResetButton onClick={handleResetAll} />
      </div>
    </AdminFilterModalShell>
  );
}