import { useState } from 'react';
import { FilterResetButton, FilterSelectField } from '@/shared/components/ui/FilterSelectField';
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
          <FilterSelectField
            id="riwayat-filter-tahun"
            label="Periode Pembayaran"
            value={tahun}
            options={[{ value: '', label: 'Semua periode' }, ...RIWAYAT_YEARS.map((y) => ({ value: y, label: `Tahun ${y}` }))]}
            onChange={setTahun}
          />
          <FilterSelectField id="riwayat-filter-status" label="Status Pembayaran" value={status} options={STATUS_OPTIONS} emptyValue="semua" onChange={setStatus} />
          <FilterSelectField id="riwayat-filter-metode" label="Metode Pembayaran" value={metode} options={METHOD_OPTIONS} onChange={setMetode} />
          <FilterSelectField id="riwayat-filter-jenis" label="Jenis Transaksi" value={jenis} options={JENIS_OPTIONS} onChange={setJenis} />
        </div>
        <FilterResetButton onClick={handleResetAll} />
      </div>
    </FilterModalShell>
  );
}