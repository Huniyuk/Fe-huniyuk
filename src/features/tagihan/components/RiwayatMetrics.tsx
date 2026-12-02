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
  tag: string;
  label: string;
  value: ReactNode;
  unit?: string;
  footLabel: string;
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
      icon: 'material-symbols:account-balance-wallet-outline',
      tone: 'teal',
      tag: year ? `Tahun ${year}` : 'Semua Tahun',
      label: year ? 'TOTAL DIBAYARKAN TAHUN INI' : 'TOTAL DIBAYARKAN',
      value: <CountUp value={totalPaid} format={formatRupiah} />,
      footLabel: 'Status Kelengkapan:',
      footValue: `${paidCount} Transaksi Lunas`,
    },
    {
      icon: 'material-symbols:trending-flat',
      tone: 'mint',
      tag: 'Sewa Kamar',
      label: 'RATA-RATA PENGELUARAN SEWA',
      value: <CountUp value={averageMonthly} format={formatRupiah} />,
      unit: '/ bulan',
      footLabel: 'Dasar Hitungan:',
      footValue: 'Tagihan sewa berstatus lunas',
    },
    {
      icon: 'material-symbols:verified-outline',
      tone: 'indigo',
      tag: 'e-Kuitansi Legal',
      label: 'KUITANSI TERVERIFIKASI',
      value: (
        <>
          <CountUp value={paidCount} /> Lembar
        </>
      ),
      unit: 'Resmi',
      footLabel: 'Validasi Pengelola:',
      footValue: 'Tercatat Digital',
    },
  ];

  return (
    <MotionGroup as="section" aria-label="Ringkasan keuangan" className="grid gap-5 md:grid-cols-3">
      {metrics.map((m, i) => (
        <MotionItem key={m.label} index={i} hover className="h-full">
          <Card className="flex h-full flex-col gap-4 p-6">
            <div className="flex items-center justify-between gap-3">
              <IconBox icon={m.icon} tone={m.tone} />
              <span className="rounded-full bg-surface-mid px-2.5 py-1 text-2xs font-semibold text-body">{m.tag}</span>
            </div>
            <div className="flex flex-col gap-1">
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
            <p className="flex flex-wrap items-center gap-1.5 border-t border-slate-200/70 pt-3 text-2xs text-body">
              {m.footLabel}
              <span className="flex items-center gap-1 font-semibold text-brand-green">
                <Icon icon="material-symbols:check-circle-outline" className="size-3.5" aria-hidden="true" />
                {m.footValue}
              </span>
            </p>
          </Card>
        </MotionItem>
      ))}
    </MotionGroup>
  );
}
