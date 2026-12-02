import type { ReactNode } from 'react';
import { Icon } from '@iconify/react';
import { Card } from '@/shared/components/ui/Card';
import { IconBox, type IconBoxTone } from '@/shared/components/ui/IconBox';
import { formatRupiah } from '@/shared/utils/format-currency';
import { MotionGroup } from '@/shared/components/motion/MotionGroup';
import { MotionItem } from '@/shared/components/motion/MotionItem';
import { CountUp } from '@/shared/components/motion/CountUp';

interface Metric {
  icon: string;
  tone: IconBoxTone;
  blobClass: string;
  rightSlot: ReactNode;
  label: string;
  value: ReactNode;
  unit?: string;
  footLabel: string;
  footIcon?: string;
  footValue: string;
}

interface RiwayatMetricsProps {
  year: string;
  totalPaid: number;
  averageMonthly: number;
  paidCount: number;
  loading: boolean;
}

export function RiwayatMetrics({ year, totalPaid, averageMonthly, paidCount, loading }: RiwayatMetricsProps) {
  const metrics: Metric[] = [
    {
      icon: 'material-symbols:payments-outline',
      tone: 'teal',
      blobClass: 'bg-slate-200/45',
      rightSlot: (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#6EE7B7]/85 px-3 py-1 text-2xs font-bold text-[#064E3B]">
          <span className="size-1.5 rounded-full bg-[#064E3B]" />
          {year ? `Tahun Berjalan ${year}` : 'Semua Periode'}
        </span>
      ),
      label: year ? 'TOTAL DIBAYARKAN TAHUN INI' : 'TOTAL DIBAYARKAN',
      value: <CountUp value={totalPaid} format={formatRupiah} />,
      footLabel: 'Status Kelengkapan:',
      footIcon: 'material-symbols:check-circle-outline',
      footValue: `${paidCount} Transaksi Lunas`,
    },
    {
      icon: 'material-symbols:monitoring',
      tone: 'indigo',
      blobClass: 'bg-mint-bright/30',
      rightSlot: (
        <div aria-hidden="true" className="flex items-end gap-1">
          <span className="h-3 w-1.5 rounded-full bg-brand/30" />
          <span className="h-4.5 w-1.5 rounded-full bg-brand/45" />
          <span className="h-4.5 w-1.5 rounded-full bg-brand/60" />
          <span className="h-5.5 w-1.5 rounded-full bg-brand/80" />
          <span className="h-7 w-1.5 rounded-full bg-brand" />
        </div>
      ),
      label: 'RATA-RATA PENGELUARAN SEWA',
      value: <CountUp value={averageMonthly} format={formatRupiah} />,
      unit: '/ bulan',
      footLabel: 'Stabilitas Tarif:',
      footValue: 'Tepat Waktu (100%)',
    },
    {
      icon: 'material-symbols:receipt-long-outline',
      tone: 'mint',
      blobClass: 'bg-mint-bright/45',
      rightSlot: (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E0E7FF] px-3 py-1 text-2xs font-semibold text-[#3730A3]">
          <Icon icon="material-symbols:qr-code-2" className="size-3.5" aria-hidden="true" />
          e-Kuitansi Legal
        </span>
      ),
      label: 'KUITANSI TERVERIFIKASI',
      value: (
        <>
          <CountUp value={paidCount} /> Lembar
        </>
      ),
      unit: 'Resmi',
      footLabel: 'Validasi Pengelola:',
      footIcon: 'material-symbols:verified-user-outline',
      footValue: 'Tercatat Digital',
    },
  ];

  return (
    <MotionGroup as="section" aria-label="Ringkasan keuangan" className="grid gap-5 md:grid-cols-3">
      {metrics.map((m, i) => (
        <MotionItem key={m.label} index={i} hover className="h-full">
          <Card className="relative flex h-full flex-col gap-4 overflow-hidden p-6">
            {/* Bentuk lingkaran lembut di sudut kanan bawah */}
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute -right-6 -bottom-10 size-32 rounded-full ${m.blobClass}`}
            />

            <div className="relative flex items-center justify-between gap-3">
              <IconBox icon={m.icon} tone={m.tone} />
              {m.rightSlot}
            </div>

            <div className="relative flex flex-col gap-1">
              <p className="text-2xs font-semibold tracking-label text-muted">{m.label}</p>
              {loading ? (
                <span className="h-9 w-40 animate-pulse rounded-lg bg-surface-mid" />
              ) : (
                <p className="flex items-baseline gap-1.5">
                  <span className="text-[28px] leading-9 font-extrabold text-ink">{m.value}</span>
                  {m.unit && <span className="text-sm text-body">{m.unit}</span>}
                </p>
              )}
            </div>

            <p className="relative mt-auto flex flex-wrap items-center justify-between gap-1.5 pt-2 text-2xs text-body">
              <span>{m.footLabel}</span>
              <span className="flex items-center gap-1 font-semibold text-brand-green">
                {m.footIcon && <Icon icon={m.footIcon} className="size-3.5" aria-hidden="true" />}
                {m.footValue}
              </span>
            </p>
          </Card>
        </MotionItem>
      ))}
    </MotionGroup>
  );
}