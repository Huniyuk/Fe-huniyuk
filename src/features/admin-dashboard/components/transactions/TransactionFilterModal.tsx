import { useEffect, useState } from 'react';
import { FilterModalShell } from '@/shared/components/ui/FilterModalShell';
import { FilterResetButton, FilterSelectField } from '@/shared/components/ui/FilterSelectField';
import type {
  EscrowStatus,
  PaymentMethodFilter,
  TransactionPeriodFilter,
  TransactionTypeFilter,
} from '@/features/admin-dashboard/types/admin-transactions.type';

const PERIODS: { value: TransactionPeriodFilter; label: string }[] = [
  { value: 'semua', label: 'Semua Periode' },
  { value: 'hari_ini', label: 'Hari Ini' },
  { value: '7_hari', label: '7 Hari Terakhir' },
  { value: 'bulan_ini', label: 'Bulan Ini' },
];

const STATUSES: { value: 'semua' | EscrowStatus; label: string }[] = [
  { value: 'semua', label: 'Semua Status' },
  { value: 'siap_cair', label: 'Siap Cair' },
  { value: 'escrow_ditahan', label: 'Escrow Ditahan (H+1)' },
  { value: 'dicairkan', label: 'Dana Dicairkan ke Owner' },
  { value: 'menunggu_verifikasi', label: 'Menunggu Verifikasi Bank' },
  { value: 'kendala', label: 'Kendala / Refund' },
];

const METHODS: { value: PaymentMethodFilter; label: string }[] = [
  { value: 'semua', label: 'Semua Metode' },
  { value: 'QRIS Dinamis', label: 'QRIS Dinamis' },
  { value: 'Mandiri VA', label: 'Mandiri VA' },
  { value: 'BCA Virtual Account', label: 'BCA Virtual Account' },
];

const TYPES: { value: TransactionTypeFilter; label: string }[] = [
  { value: 'semua', label: 'Semua Transaksi' },
  { value: 'sewa_baru', label: 'Sewa Kamar Baru' },
  { value: 'perpanjangan', label: 'Perpanjangan Sewa' },
  { value: 'deposit', label: 'Deposit / Jaminan' },
];

export interface TransactionFilterValues {
  period: TransactionPeriodFilter;
  status: 'semua' | EscrowStatus;
  method: PaymentMethodFilter;
  type: TransactionTypeFilter;
}

interface TransactionFilterModalProps {
  open: boolean;
  values: TransactionFilterValues;
  onClose: () => void;
  onApply: (next: TransactionFilterValues) => void;
}

export function TransactionFilterModal({ open, values, onClose, onApply }: TransactionFilterModalProps) {
  const [draft, setDraft] = useState<TransactionFilterValues>(values);

  useEffect(() => {
    if (open) setDraft(values);
  }, [open, values]);

  const handleApply = () => {
    onApply(draft);
    onClose();
  };

  return (
    <FilterModalShell
      open={open}
      badgeText="Filter Transaksi"
      title="Filter Monitoring Transaksi"
      subtitle="Atur filter untuk melihat data transaksi kos sesuai kebutuhan"
      onClose={onClose}
      onApply={handleApply}
    >
      <div className="flex flex-col gap-5">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FilterSelectField
            id="trx-filter-period"
            label="Periode"
            value={draft.period}
            options={PERIODS}
            emptyValue="semua"
            onChange={(period) => setDraft((prev) => ({ ...prev, period }))}
          />
          <FilterSelectField
            id="trx-filter-status"
            label="Status Pembayaran"
            value={draft.status}
            options={STATUSES}
            emptyValue="semua"
            onChange={(status) => setDraft((prev) => ({ ...prev, status }))}
          />
          <FilterSelectField
            id="trx-filter-method"
            label="Metode pembayaran"
            value={draft.method}
            options={METHODS}
            emptyValue="semua"
            onChange={(method) => setDraft((prev) => ({ ...prev, method }))}
          />
          <FilterSelectField
            id="trx-filter-type"
            label="Jenis Transaksi"
            value={draft.type}
            options={TYPES}
            emptyValue="semua"
            onChange={(type) => setDraft((prev) => ({ ...prev, type }))}
          />
        </div>

        <FilterResetButton
          onClick={() =>
            setDraft({
              period: 'semua',
              status: 'semua',
              method: 'semua',
              type: 'semua',
            })
          }
        />
      </div>
    </FilterModalShell>
  );
}