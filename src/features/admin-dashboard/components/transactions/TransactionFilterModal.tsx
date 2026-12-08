import { useState } from 'react';
import { FilterModalShell } from '@/shared/components/ui/FilterModalShell';
import { FilterResetButton, FilterSelectField } from '@/shared/components/ui/FilterSelectField';
import type { TxFilters, TxPeriod } from '@/features/admin-dashboard/types/admin-transactions.type';

const PERIODS: { value: TxPeriod; label: string }[] = [
  { value: 'semua', label: 'Semua Periode' },
  { value: 'hari_ini', label: 'Hari Ini' },
  { value: '7_hari', label: '7 Hari Terakhir' },
  { value: 'bulan_ini', label: 'Bulan Ini' },
];

const EMPTY: TxFilters = { period: 'semua', method: 'semua' };

interface TransactionFilterModalProps {
  values: TxFilters;
  methods: string[];
  onClose: () => void;
  onApply: (next: TxFilters) => void;
}

export function TransactionFilterModal({ values, methods, onClose, onApply }: TransactionFilterModalProps) {
  const [draft, setDraft] = useState(values);
  const methodOptions = [{ value: 'semua', label: 'Semua Metode' }, ...methods.map((m) => ({ value: m, label: m }))];

  return (
    <FilterModalShell
      open
      badgeText="Filter Transaksi"
      title="Filter Monitoring Transaksi"
      subtitle="Atur filter untuk melihat data transaksi kos sesuai kebutuhan"
      onClose={onClose}
      onApply={() => {
        onApply(draft);
        onClose();
      }}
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
            id="trx-filter-method"
            label="Metode Pembayaran"
            value={draft.method}
            options={methodOptions}
            emptyValue="semua"
            onChange={(method) => setDraft((prev) => ({ ...prev, method }))}
          />
        </div>
        <FilterResetButton onClick={() => setDraft(EMPTY)} />
      </div>
    </FilterModalShell>
  );
}
