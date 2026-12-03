import { useState } from 'react';
import { FilterModalShell } from '@/shared/components/ui/FilterModalShell';
import { FilterResetButton, FilterSelectField } from '@/shared/components/ui/FilterSelectField';
import { KATEGORI_OPTIONS } from '@/features/laporan-kerusakan';

interface ReportFilterModalProps {
  open: boolean;
  kategori: string;
  onClose: () => void;
  onApply: (kategori: string) => void;
}

export function ReportFilterModal({ open, kategori, onClose, onApply }: ReportFilterModalProps) {
  const [draft, setDraft] = useState(kategori);


  const handleApply = () => {
    onApply(draft);
    onClose();
  };

  return (
    <FilterModalShell
      open={open}
      badgeText="Filter Laporan"
      title="Filter Laporan Kerusakan"
      subtitle="Saring laporan kerusakan berdasarkan kategori kerusakan"
      onClose={onClose}
      onApply={handleApply}
    >
      <div className="flex flex-col gap-5">
        <FilterSelectField
          id="report-filter-kategori"
          label="Kategori Kerusakan"
          value={draft}
          options={[{ value: '', label: 'Semua kategori' }, ...KATEGORI_OPTIONS.map((k) => ({ value: k.value as string, label: k.label }))]}
          onChange={setDraft}
        />
        <FilterResetButton onClick={() => setDraft('')} />
      </div>
    </FilterModalShell>
  );
}
