import { useEffect, useState } from 'react';
import { Icon } from '@iconify/react';
import { cn } from '@/shared/utils/cn';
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

function SelectField<T extends string>({
  id,
  label,
  value,
  options,
  onChange,
}: {
  id: string;
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (val: T) => void;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-bold text-[#1E293B]">
        {label} <span className="text-rose-500">*</span>
      </label>
      <div className="relative mt-2">
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value as T)}
          className={cn(
            'w-full appearance-none rounded-xl border border-slate-300 bg-white py-3 pr-10 pl-4 text-xs font-medium outline-none transition focus:border-[#0D9488] focus:ring-2 focus:ring-[#0D9488]/20',
            value ? 'text-[#1E293B]' : 'text-slate-400',
          )}
        >
          {options.map((item) => (
            <option key={item.label} value={item.value} className="text-[#1E293B]">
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
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <SelectField
            id="kos-filter-type"
            label="Tipe Kos"
            value={draft.type}
            options={TYPE_OPTIONS}
            onChange={(type) => setDraft((prev) => ({ ...prev, type }))}
          />

          <SelectField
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

          <SelectField
            id="kos-filter-photo"
            label="Kelengkapan Foto"
            value={draft.photoCompleteness}
            options={PHOTO_OPTIONS}
            onChange={(photoCompleteness) => setDraft((prev) => ({ ...prev, photoCompleteness }))}
          />

          <SelectField
            id="kos-filter-doc"
            label="Kelengkapan Dokumen"
            value={draft.docCompleteness}
            options={DOC_OPTIONS}
            onChange={(docCompleteness) => setDraft((prev) => ({ ...prev, docCompleteness }))}
          />
        </div>

        {/* Area / Kota */}
        <div>
          <label htmlFor="kos-filter-city" className="block text-sm font-bold text-[#1E293B]">
            Area / Kota <span className="text-rose-500">*</span>
          </label>
          <div className="relative mt-2">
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