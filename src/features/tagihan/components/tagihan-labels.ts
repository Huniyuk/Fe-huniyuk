import type { BadgeTone } from '@/shared/components/ui/Badge';
import type { MetodePembayaran, Tagihan, TagihanStatus } from '@/features/tagihan/types/tagihan.type';
import { formatDateShort } from '@/shared/utils/date';

export const STATUS_META: Record<TagihanStatus, { label: string; tone: BadgeTone; icon: string }> = {
  menunggu: { label: 'Menunggu Pembayaran', tone: 'danger', icon: 'material-symbols:schedule-outline' },
  diproses: { label: 'Menunggu Konfirmasi Bayar', tone: 'info', icon: 'material-symbols:hourglass-top' },
  terlambat: { label: 'Terlambat', tone: 'critical', icon: 'material-symbols:warning-outline' },
  lunas: { label: 'Lunas', tone: 'success', icon: 'material-symbols:check-circle-outline' },
  gagal: { label: 'Kedaluwarsa / Batal', tone: 'neutral', icon: 'material-symbols:cancel-outline' },
};

const BANK_ICON = 'material-symbols:account-balance-outline';
const WALLET_ICON = 'material-symbols:account-balance-wallet-outline';
const QR_ICON = 'material-symbols:qr-code-2';

export const METODE_OPTIONS: { value: MetodePembayaran; label: string; description: string; icon: string; badge?: string }[] = [
  { value: 'bca_va', label: 'BCA Virtual Account', description: 'Verifikasi otomatis • Metode Utama', icon: BANK_ICON },
  { value: 'mandiri_va', label: 'Mandiri Virtual Account', description: "Livin' by Mandiri, ATM & Internet Banking", icon: BANK_ICON },
  { value: 'bri_va', label: 'BRI Virtual Account', description: 'BRImo, ATM & Internet Banking BRI', icon: BANK_ICON },
  { value: 'bni_va', label: 'BNI Virtual Account', description: 'BNI Mobile, ATM & Internet Banking', icon: BANK_ICON },
  { value: 'qris', label: 'QRIS Instant Pay', description: 'Scan dengan BCA, BRImo, Livin, GoPay, OVO, Dana', icon: QR_ICON, badge: 'Gratis' },
  { value: 'gopay', label: 'GoPay', description: 'Langsung dialihkan ke aplikasi Gojek / GoPay', icon: WALLET_ICON },
  { value: 'shopeepay', label: 'ShopeePay', description: 'Langsung dialihkan ke aplikasi Shopee', icon: WALLET_ICON },
];

const METHOD_LABELS: [RegExp, string, string][] = [
  [/qris/i, 'QRIS', QR_ICON],
  [/gopay/i, 'GoPay', WALLET_ICON],
  [/shopee/i, 'ShopeePay', WALLET_ICON],
  [/bca/i, 'BCA Virtual Account', BANK_ICON],
  [/mandiri|echannel/i, 'Mandiri Virtual Account', BANK_ICON],
  [/bni/i, 'BNI Virtual Account', BANK_ICON],
  [/bri/i, 'BRI Virtual Account', BANK_ICON],
  [/bank|va|transfer/i, 'Transfer Bank', BANK_ICON],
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
