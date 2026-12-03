import { useState } from 'react';
import { FilterModalShell } from '@/shared/components/ui/FilterModalShell';
import { FilterResetButton, FilterSelectField } from '@/shared/components/ui/FilterSelectField';
import type { RoomSort, RoomStatusFilter } from '@/features/owner-rooms/types/room.type';

export const DEFAULT_ROOM_SORT: RoomSort = 'nomor-asc';

const STATUS: { value: RoomStatusFilter; label: string }[] = [
  { value: 'semua', label: 'Semua status' },
  { value: 'tersedia', label: 'Tersedia' },
  { value: 'terisi', label: 'Penuh / Terisi' },
  { value: 'tiket', label: 'Ada Tiket Perbaikan' },
];

const SORTS: { value: RoomSort; label: string }[] = [
  { value: 'nomor-asc', label: 'Nomor Kamar (Ascending)' },
  { value: 'nomor-desc', label: 'Nomor Kamar (Descending)' },
  { value: 'harga-asc', label: 'Tarif Termurah' },
  { value: 'harga-desc', label: 'Tarif Termahal' },
];

interface RoomsFilterModalProps {
  open: boolean;
  status: RoomStatusFilter;
  sort: RoomSort;
  counts: Record<RoomStatusFilter, number>;
  onClose: () => void;
  onApply: (next: { status: RoomStatusFilter; sort: RoomSort }) => void;
}

export function RoomsFilterModal({ open, status, sort, counts, onClose, onApply }: RoomsFilterModalProps) {
  const [draftStatus, setDraftStatus] = useState(status);
  const [draftSort, setDraftSort] = useState(sort);


  const handleApply = () => {
    onApply({ status: draftStatus, sort: draftSort });
    onClose();
  };

  return (
    <FilterModalShell
      open={open}
      badgeText="Filter Kamar"
      title="Filter Daftar Kamar"
      subtitle="Saring kamar berdasarkan status hunian dan atur urutan tampilannya"
      onClose={onClose}
      onApply={handleApply}
    >
      <div className="flex flex-col gap-5">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FilterSelectField
            id="rooms-filter-status"
            label="Status Kamar"
            value={draftStatus}
            options={STATUS.map((s) => ({ value: s.value, label: `${s.label} (${counts[s.value]})` }))}
            emptyValue="semua"
            onChange={setDraftStatus}
          />
          <FilterSelectField
            id="rooms-filter-sort"
            label="Urutkan"
            value={draftSort}
            options={SORTS}
            emptyValue={DEFAULT_ROOM_SORT}
            onChange={setDraftSort}
          />
        </div>
        <FilterResetButton
          onClick={() => {
            setDraftStatus('semua');
            setDraftSort(DEFAULT_ROOM_SORT);
          }}
        />
      </div>
    </FilterModalShell>
  );
}
