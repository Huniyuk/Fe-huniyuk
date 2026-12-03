import { useState } from 'react';
import { FilterResetButton, FilterSelectField } from '@/shared/components/ui/FilterSelectField';
import { AdminFilterModalShell } from '@/features/admin-dashboard/components/filters/AdminFilterModalShell';
import type { CurationFilters } from '@/features/admin-dashboard/types/admin-curation.type';

const TYPE_OPTIONS = [
  { value: '', label: 'Semua Tipe' },
  { value: 'Putra', label: 'Putra' },
  { value: 'Putri', label: 'Putri' },
  { value: 'Campur', label: 'Campur' },
];

const ELIGIBILITY_OPTIONS: { value: CurationFilters['eligibilityStatus']; label: string }[] = [
  { value: '', label: 'Semua status' },
  { value: 'layak', label: 'Layak' },
  { value: 'revisi', label: 'Perlu Revisi' },
  { value: 'tidak_layak', label: 'Tidak Layak' },
];

const PHOTO_OPTIONS: { value: CurationFilters['photoCompleteness']; label: string }[] = [
  { value: '', label: 'Semua' },
  { value: 'lengkap', label: 'Lengkap' },
  { value: 'revisi', label: 'Perlu Revisi' },
];

const DOC_OPTIONS: { value: CurationFilters['docCompleteness']; label: string }[] = [
  { value: '', label: 'Semua' },
  { value: 'lengkap', label: 'Lengkap' },
  { value: 'belum', label: 'Belum Lengkap' },
];

interface KosVerificationFilterModalProps {
  open: boolean;
  filters: CurationFilters;
  cities: string[];
  onClose: () => void;
  onApply: (next: CurationFilters) => void;
}

export function KosVerificationFilterModal({
  open,
  filters,
  cities,
  onClose,
  onApply,
}: KosVerificationFilterModalProps) {
  const [draft, setDraft] = useState<CurationFilters>(filters);

  const handleResetAll = () => {
    setDraft({
      type: '',
      kelayakan: '',
      eligibilityStatus: '',
      docCompleteness: '',
      photoCompleteness: '',
      city: '',
    });
  };

  const handleApply = () => {
    onApply(draft);
    onClose();
  };

  return (
    <AdminFilterModalShell
      open={open}
      badgeText="Verifikasi Properti Kos"
      title="Filter Verifikasi Kos"
      subtitle="Saring data kos berdasarkan kategori dan status verifikasinya"
      onClose={onClose}
      onApply={handleApply}
    >
      <div className="flex flex-col gap-5">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FilterSelectField
            id="kos-filter-type"
            label="Tipe Kos"
            value={draft.type}
            options={TYPE_OPTIONS}
            onChange={(type) => setDraft((prev) => ({ ...prev, type }))}
          />

          <FilterSelectField
            id="kos-filter-eligibility"
            label="Status Kelayakan"
            value={draft.eligibilityStatus}
            options={ELIGIBILITY_OPTIONS}
            onChange={(eligibilityStatus) =>
              setDraft((prev) => ({
                ...prev,
                eligibilityStatus,
                kelayakan: eligibilityStatus === 'layak' ? 'lengkap' : eligibilityStatus ? 'belum' : '',
              }))
            }
          />

          <FilterSelectField
            id="kos-filter-photo"
            label="Kelengkapan Foto"
            value={draft.photoCompleteness}
            options={PHOTO_OPTIONS}
            onChange={(photoCompleteness) => setDraft((prev) => ({ ...prev, photoCompleteness }))}
          />

          <FilterSelectField
            id="kos-filter-doc"
            label="Kelengkapan Dokumen"
            value={draft.docCompleteness}
            options={DOC_OPTIONS}
            onChange={(docCompleteness) => setDraft((prev) => ({ ...prev, docCompleteness }))}
          />
        </div>

        <FilterSelectField
          id="kos-filter-city"
          label="Area / Kota"
          value={draft.city}
          options={[{ value: '', label: 'Pilih area atau kota' }, ...cities.map((city) => ({ value: city, label: city }))]}
          onChange={(city) => setDraft((prev) => ({ ...prev, city }))}
        />

        <FilterResetButton onClick={handleResetAll} />
      </div>
    </AdminFilterModalShell>
  );
}