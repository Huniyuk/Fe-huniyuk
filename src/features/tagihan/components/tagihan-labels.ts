import type { BadgeTone } from '@/shared/components/ui/Badge';
import type { MetodePembayaran, Tagihan, TagihanStatus } from '@/features/tagihan/types/tagihan.type';
import { formatDateShort } from '@/shared/utils/date';

export const STATUS_META: Record<TagihanStatus, { label: string; tone: BadgeTone; icon: string }> = {
  menunggu: { label: 'Menunggu Pembayaran', tone: 'danger', icon: 'material-symbols:schedule-outline' },
  terlambat: { label: 'Terlambat', tone: 'critical', icon: 'material-symbols:warning-outline' },
  lunas: { label: 'Lunas', tone: 'success', icon: 'material-symbols:check-circle-outline' },
  gagal: { label: 'Gagal / Kedaluwarsa', tone: 'neutral', icon: 'material-symbols:cancel-outline' },
};

export const METODE_OPTIONS: { value: MetodePembayaran; label: string; description: string; icon: string; badge?: string }[] = [
  { value: 'bca_va', label: 'BCA Virtual Account', description: 'Verifikasi otomatis • Metode Utama', icon: 'material-symbols:account-balance-outline' },
  { value: 'mandiri_va', label: 'Mandiri Virtual Account', description: "Livin' by Mandiri, ATM & Internet Banking", icon: 'material-symbols:account-balance-outline' },
  { value: 'qris', label: 'QRIS Bebas Biaya', description: 'Scan dengan BCA, BRImo, Livin, GoPay, OVO, Dana', icon: 'material-symbols:qr-code-2', badge: 'Gratis' },
  { value: 'ewallet', label: 'GoPay / ShopeePay', description: 'Langsung dialihkan ke aplikasi dompet digital', icon: 'material-symbols:account-balance-wallet-outline' },
];

const METHOD_LABELS: [RegExp, string, string][] = [
  [/qris/i, 'QRIS', 'material-symbols:qr-code-2'],
  [/gopay/i, 'GoPay', 'material-symbols:account-balance-wallet-outline'],
  [/shopee/i, 'ShopeePay', 'material-symbols:account-balance-wallet-outline'],
  [/ovo|dana|ewallet|e-wallet/i, 'E-Wallet', 'material-symbols:account-balance-wallet-outline'],
  [/bca/i, 'BCA Virtual Account', 'material-symbols:account-balance-outline'],
  [/mandiri|echannel/i, 'Mandiri Virtual Account', 'material-symbols:account-balance-outline'],
  [/bni/i, 'BNI Virtual Account', 'material-symbols:account-balance-outline'],
  [/bri/i, 'BRI Virtual Account', 'material-symbols:account-balance-outline'],
  [/bank|va|transfer/i, 'Transfer Bank', 'material-symbols:account-balance-outline'],
  [/credit|kartu/i, 'Kartu Kredit', 'material-symbols:credit-card-outline'],
  [/tunai|cash/i, 'Tunai', 'material-symbols:payments-outline'],
];

export function methodMeta(raw: string | null): { label: string; icon: string } {
  if (!raw) return { label: '-', icon: 'material-symbols:payments-outline' };
  const hit = METHOD_LABELS.find(([re]) => re.test(raw));
  return hit ? { label: hit[1], icon: hit[2] } : { label: raw.replace(/_/g, ' '), icon: 'material-symbols:payments-outline' };
}

export function periodText(t: Pick<Tagihan, 'periodStart' | 'periodEnd'>): string | null {
  const start = formatDateShort(t.periodStart);
  const end = formatDateShort(t.periodEnd);
  if (start && end) return `${start} - ${end}`;
  return start ?? end;
}

export const invoiceFileName = (t: Pick<Tagihan, 'invoiceNumber' | 'id'>) =>
  `kuitansi-${(t.invoiceNumber !== '-' ? t.invoiceNumber : t.id).replace(/[^a-z0-9-]+/gi, '-').replace(/^-|-$/g, '')}.pdf`;
