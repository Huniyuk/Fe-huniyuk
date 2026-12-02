import { useEffect, useState } from 'react';
import { Icon } from '@iconify/react';
import { cn } from '@/shared/utils/cn';
import { FilterModalShell } from '@/shared/components/ui/FilterModalShell';
import { RIWAYAT_YEARS } from '@/features/tagihan/hooks/useRiwayatFilters';
import type { RiwayatFilters, StatusFilterApi, TagihanJenis } from '@/features/tagihan/types/tagihan.type';

const STATUS_OPTIONS: { value: StatusFilterApi; label: string }[] = [
  { value: 'semua', label: 'Semua status' },
  { value: 'lunas', label: 'Lunas' },
  { value: 'menunggu_pembayaran', label: 'Menunggu Pembayaran' },
  { value: 'sedang_diproses', label: 'Sedang Diproses' },
  { value: 'kadaluarsa', label: 'Kedaluwarsa' },
  { value: 'batal', label: 'Batal' },
];

const METHOD_OPTIONS: { value: string; label: string }[] = [
  { value: '', label: 'Semua metode' },
  { value: 'qris', label: 'QRIS' },
  { value: 'bca', label: 'BCA Virtual Account' },
  { value: 'mandiri', label: 'Mandiri Virtual Account' },
  { value: 'bri', label: 'BRI Virtual Account' },
  { value: 'bni', label: 'BNI Virtual Account' },
  { value: 'gopay', label: 'GoPay' },
  { value: 'shopeepay', label: 'ShopeePay' },
];

const JENIS_OPTIONS: { value: '' | TagihanJenis; label: string }[] = [
  { value: '', label: 'Semua Transaksi' },
  { value: 'sewa', label: 'Sewa Kamar' },
  { value: 'tambahan', label: 'Deposit & Tambahan' },
];

interface RiwayatFilterModalProps {
  open: boolean;
  filters: RiwayatFilters;
  onClose: () => void;
  onApply: (patch: Partial<RiwayatFilters>) => void;
}

export function RiwayatFilterModal({ open, filters, onClose, onApply }: RiwayatFilterModalProps) {
  const [tahun, setTahun] = useState(filters.tahun);
  const [status, setStatus] = useState<StatusFilterApi>(filters.status);
  const [metode, setMetode] = useState(filters.metode ?? '');
  const [jenis, setJenis] = useState<'' | TagihanJenis>(filters.jenis);

  useEffect(() => {
    if (!open) return;
    setTahun(filters.tahun);
    setStatus(filters.status);
    setMetode(filters.metode ?? '');
    setJenis(filters.jenis);
  }, [open, filters]);

  const handleResetAll = () => {
    setTahun('');
    setStatus('semua');
    setMetode('');
    setJenis('');
  };

  const handleApply = () => {
    onApply({ tahun, status, metode, jenis });
    onClose();
  };

  const selectClass = (active: boolean) =>
    cn(
      'w-full appearance-none rounded-xl border border-slate-300 bg-white py-3 pr-10 pl-4 text-xs font-medium outline-none transition focus:border-[#0D9488] focus:ring-2 focus:ring-[#0D9488]/20',
      active ? 'text-[#1E293B]' : 'text-slate-400',
    );

  return (
    <FilterModalShell
      open={open}
      badgeText="Filter Transaksi"
      title="Filter Riwayat Transaksi"
      subtitle="Saring data pembayaran kos berdasarkan periode, metode, dan status transaksi"
      onClose={onClose}
      onApply={handleApply}
    >
      <div className="flex flex-col gap-5">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {/* Periode Pembayaran */}
          <div>
            <label htmlFor="riwayat-filter-tahun" className="block text-sm font-bold text-[#1E293B]">
              Periode Pembayaran <span className="text-rose-500">*</span>
            </label>
            <div className="relative mt-2">
              <select
                id="riwayat-filter-tahun"
                value={tahun}
                onChange={(e) => setTahun(e.target.value)}
                className={selectClass(Boolean(tahun))}
              >
                <option value="">Semua periode</option>
                {RIWAYAT_YEARS.map((y) => (
                  <option key={y} value={y} className="text-[#1E293B]">
                    Tahun {y}
                  </option>
                ))}
              </select>
              <Icon
                icon="material-symbols:keyboard-arrow-down"
                className="pointer-events-none absolute top-1/2 right-3.5 size-5 -translate-y-1/2 text-slate-500"
              />
            </div>
          </div>

          {/* Status Pembayaran */}
          <div>
            <label htmlFor="riwayat-filter-status" className="block text-sm font-bold text-[#1E293B]">
              Status Pembayaran <span className="text-rose-500">*</span>
            </label>
            <div className="relative mt-2">
              <select
                id="riwayat-filter-status"
                value={status}
                onChange={(e) => setStatus(e.target.value as StatusFilterApi)}
                className={selectClass(status !== 'semua')}
              >
                {STATUS_OPTIONS.map((item) => (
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

          {/* Metode Pembayaran */}
          <div>
            <label htmlFor="riwayat-filter-metode" className="block text-sm font-bold text-[#1E293B]">
              Metode Pembayaran <span className="text-rose-500">*</span>
            </label>
            <div className="relative mt-2">
              <select
                id="riwayat-filter-metode"
                value={metode}
                onChange={(e) => setMetode(e.target.value)}
                className={selectClass(Boolean(metode))}
              >
                {METHOD_OPTIONS.map((item) => (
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

          {/* Jenis Transaksi */}
          <div>
            <label htmlFor="riwayat-filter-jenis" className="block text-sm font-bold text-[#1E293B]">
              Jenis Transaksi <span className="text-rose-500">*</span>
            </label>
            <div className="relative mt-2">
              <select
                id="riwayat-filter-jenis"
                value={jenis}
                onChange={(e) => setJenis(e.target.value as '' | TagihanJenis)}
                className={selectClass(Boolean(jenis))}
              >
                {JENIS_OPTIONS.map((item) => (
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
    </FilterModalShell>
  );
}