import { useEffect, useState } from 'react';
import { Icon } from '@iconify/react';
import { cn } from '@/shared/utils/cn';
import { AdminFilterModalShell } from '@/features/admin-dashboard/components/filters/AdminFilterModalShell';
import type { CurationFilters } from '@/features/admin-dashboard/types/admin-curation.type';

const TYPE_PILLS = [
  { value: '', label: 'Semua' },
  { value: 'Putra', label: 'Putra' },
  { value: 'Putri', label: 'Putri' },
  { value: 'Campur', label: 'Campur' },
];

const ELIGIBILITY_PILLS: { value: CurationFilters['eligibilityStatus']; label: string }[] = [
  { value: '', label: 'Semua' },
  { value: 'layak', label: 'Layak' },
  { value: 'revisi', label: 'Perlu Revisi' },
  { value: 'tidak_layak', label: 'Tidak Layak' },
];

const DOC_PILLS: { value: CurationFilters['docCompleteness']; label: string }[] = [
  { value: '', label: 'Semua' },
  { value: 'lengkap', label: 'Lengkap' },
  { value: 'belum', label: 'Belum Lengkap' },
];

const PHOTO_PILLS: { value: CurationFilters['photoCompleteness']; label: string }[] = [
  { value: '', label: 'Semua' },
  { value: 'lengkap', label: 'Lengkap' },
  { value: 'revisi', label: 'Perlu Revisi' },
];

interface KosVerificationFilterModalProps {
  open: boolean;
  filters: CurationFilters;
  cities: string[];
  onClose: () => void;
  onApply: (next: CurationFilters) => void;
}

function PillGroup<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (val: T) => void;
}) {
  return (
    <div>
      <p className="text-sm font-bold text-[#1E293B]">
        {label} <span className="text-rose-500">*</span>
      </p>
      <div className="mt-2.5 flex flex-wrap gap-2">
        {options.map((item) => {
          const active = value === item.value;
          return (
            <button
              key={item.label}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(item.value)}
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
  );
}

export function KosVerificationFilterModal({
  open,
  filters,
  cities,
  onClose,
  onApply,
}: KosVerificationFilterModalProps) {
  const [draft, setDraft] = useState<CurationFilters>(filters);

  useEffect(() => {
    if (open) setDraft(filters);
  }, [open, filters]);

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
        <PillGroup
          label="Tipe Kos"
          options={TYPE_PILLS}
          value={draft.type}
          onChange={(type) => setDraft((prev) => ({ ...prev, type }))}
        />

        <PillGroup
          label="Status Kelayakan"
          options={ELIGIBILITY_PILLS}
          value={draft.eligibilityStatus}
          onChange={(eligibilityStatus) =>
            setDraft((prev) => ({
              ...prev,
              eligibilityStatus,
              kelayakan: eligibilityStatus === 'layak' ? 'lengkap' : eligibilityStatus ? 'belum' : '',
            }))
          }
        />

        <PillGroup
          label="Kelengkapan Dokumen"
          options={DOC_PILLS}
          value={draft.docCompleteness}
          onChange={(docCompleteness) => setDraft((prev) => ({ ...prev, docCompleteness }))}
        />

        <PillGroup
          label="Kelengkapan Foto"
          options={PHOTO_PILLS}
          value={draft.photoCompleteness}
          onChange={(photoCompleteness) => setDraft((prev) => ({ ...prev, photoCompleteness }))}
        />

        {/* Area / Kota */}
        <div>
          <label htmlFor="kos-filter-city" className="block text-sm font-bold text-[#1E293B]">
            Area / Kota <span className="text-rose-500">*</span>
          </label>
          <div className="relative mt-2.5">
            <select
              id="kos-filter-city"
              value={draft.city}
              onChange={(e) => setDraft((prev) => ({ ...prev, city: e.target.value }))}
              className={cn(
                'w-full appearance-none rounded-xl border border-slate-300 bg-white py-3 pr-10 pl-4 text-xs font-medium outline-none transition focus:border-[#0D9488] focus:ring-2 focus:ring-[#0D9488]/20',
                draft.city ? 'text-[#1E293B]' : 'text-slate-400',
              )}
            >
              <option value="">Pilih area atau kota</option>
              {cities.map((city) => (
                <option key={city} value={city} className="text-[#1E293B]">
                  {city}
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