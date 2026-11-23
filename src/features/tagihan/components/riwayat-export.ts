import { formatDateShort } from '@/shared/utils/date';
import { STATUS_META, methodMeta } from '@/features/tagihan/components/tagihan-labels';
import type { Tagihan } from '@/features/tagihan/types/tagihan.type';

export function exportRiwayatCsv(items: Tagihan[], year: string) {
  const header = ['No. Invoice', 'Keterangan', 'Tanggal Bayar', 'Metode', 'Nominal', 'Status'];
  const rows = items.map((t) => [t.invoiceNumber, t.title, formatDateShort(t.paidAt) ?? '', methodMeta(t.paymentMethod).label, String(t.total), STATUS_META[t.status].label]);
  const csv = [header, ...rows].map((r) => r.map((c) => `"${c.replace(/"/g, '""')}"`).join(',')).join('\n');
  const url = URL.createObjectURL(new Blob([String.fromCharCode(0xfeff) + csv], { type: 'text/csv;charset=utf-8' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = `rekap-pembayaran-${year || 'semua'}.csv`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
