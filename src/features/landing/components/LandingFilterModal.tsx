import { useState } from 'react';
import { FilterModalShell } from '@/shared/components/ui/FilterModalShell';
import { FilterResetButton, FilterSelectField } from '@/shared/components/ui/FilterSelectField';
import { PRICE_RANGES } from '@/features/katalog';

interface LandingFilterModalProps {
  open: boolean;
  tipe: string;
  harga: string;
  categories: { name: string }[];
  onClose: () => void;
  onApply: (next: { tipe: string; harga: string }) => void;
}

export function LandingFilterModal({ open, tipe, harga, categories, onClose, onApply }: LandingFilterModalProps) {
  const [draftTipe, setDraftTipe] = useState(tipe);
  const [draftHarga, setDraftHarga] = useState(harga);


  const handleApply = () => {
    onApply({ tipe: draftTipe, harga: draftHarga });
    onClose();
  };

  return (
    <FilterModalShell
      open={open}
      badgeText="Filter Kos"
      title="Filter Pencarian Kos"
      subtitle="Saring daftar kos berdasarkan tipe kos dan rentang harga sewa"
      footerNote="Filter akan diterapkan pada daftar rekomendasi kos"
      onClose={onClose}
      onApply={handleApply}
    >
      <div className="flex flex-col gap-5">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FilterSelectField
            id="landing-filter-tipe"
            label="Tipe Kos"
            value={draftTipe}
            options={[{ value: '', label: 'Semua tipe kos' }, ...categories.map((c) => ({ value: c.name, label: c.name }))]}
            onChange={setDraftTipe}
          />
          <FilterSelectField
            id="landing-filter-harga"
            label="Rentang Harga"
            value={draftHarga}
            options={PRICE_RANGES.map((p) => ({ value: p.value, label: p.label }))}
            onChange={setDraftHarga}
          />
        </div>
        <FilterResetButton
          onClick={() => {
            setDraftTipe('');
            setDraftHarga('');
          }}
        />
      </div>
    </FilterModalShell>
  );
}
