import { useState } from 'react';
import { FilterModalShell } from '@/shared/components/ui/FilterModalShell';
import { FilterResetButton, FilterSelectField } from '@/shared/components/ui/FilterSelectField';
import type { NotificationRangeFilter, NotificationStatusFilter } from '@/features/notifications/types/notification.type';

const RANGE_OPTIONS: { value: NotificationRangeFilter; label: string }[] = [
  { value: 'semua', label: 'Semua waktu' },
  { value: 'hari_ini', label: 'Hari ini' },
  { value: '7_hari', label: '7 hari terakhir' },
  { value: '30_hari', label: '30 hari terakhir' },
];

const STATUS_OPTIONS: { value: NotificationStatusFilter; label: string }[] = [
  { value: 'semua', label: 'Semua notifikasi' },
  { value: 'belum_dibaca', label: 'Belum dibaca' },
  { value: 'sudah_dibaca', label: 'Sudah dibaca' },
];

interface NotificationFilterModalProps {
  open: boolean;
  rentang: NotificationRangeFilter;
  status: NotificationStatusFilter;
  onClose: () => void;
  onApply: (next: { rentang: NotificationRangeFilter; status: NotificationStatusFilter }) => void;
}

export function NotificationFilterModal({ open, rentang, status, onClose, onApply }: NotificationFilterModalProps) {
  const [draftRentang, setDraftRentang] = useState(rentang);
  const [draftStatus, setDraftStatus] = useState(status);


  const handleApply = () => {
    onApply({ rentang: draftRentang, status: draftStatus });
    onClose();
  };

  return (
    <FilterModalShell
      open={open}
      badgeText="Filter Notifikasi"
      title="Filter Notifikasi"
      subtitle="Saring notifikasi berdasarkan rentang waktu dan status baca"
      onClose={onClose}
      onApply={handleApply}
    >
      <div className="flex flex-col gap-5">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FilterSelectField
            id="notif-filter-time"
            label="Rentang Waktu"
            value={draftRentang}
            options={RANGE_OPTIONS}
            emptyValue="semua"
            onChange={setDraftRentang}
          />
          <FilterSelectField
            id="notif-filter-status"
            label="Status Notifikasi"
            value={draftStatus}
            options={STATUS_OPTIONS}
            emptyValue="semua"
            onChange={setDraftStatus}
          />
        </div>
        <FilterResetButton
          onClick={() => {
            setDraftRentang('semua');
            setDraftStatus('semua');
          }}
        />
      </div>
    </FilterModalShell>
  );
}
