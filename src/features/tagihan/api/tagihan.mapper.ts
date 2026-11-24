import type {
  CheckoutResult,
  KuitansiData,
  PaymentTransaction,
  Raw,
  RiwayatResult,
  RiwayatSummary,
  Tagihan,
  TagihanItem,
  TagihanJenis,
  TagihanStatus,
} from '@/features/tagihan/types/tagihan.type';

const isRaw = (v: unknown): v is Raw => typeof v === 'object' && v !== null && !Array.isArray(v);

function get(raw: Raw, path: string): unknown {
  let cur: unknown = raw;
  for (const key of path.split('.')) {
    if (!isRaw(cur)) return undefined;
    cur = cur[key];
  }
  return cur;
}

function pickString(raw: Raw, paths: string[]): string | null {
  for (const p of paths) {
    const v = get(raw, p);
    if (typeof v === 'string' && v.trim()) return v.trim();
    if (typeof v === 'number') return String(v);
  }
  return null;
}

function pickNumber(raw: Raw, paths: string[]): number | null {
  for (const p of paths) {
    const v = get(raw, p);
    if (v === null || v === undefined || v === '') continue;
    const n = Number(v);
    if (Number.isFinite(n)) return n;
  }
  return null;
}

function pickBool(raw: Raw, paths: string[]): boolean {
  for (const p of paths) {
    const v = get(raw, p);
    if (typeof v === 'boolean') return v;
    if (v === 1 || v === '1' || v === 'true') return true;
    if (v === 0 || v === '0' || v === 'false') return false;
  }
  return false;
}

export function unwrap(body: unknown): unknown {
  if (isRaw(body) && 'data' in body) return body.data;
  return body;
}

function toStatus(value: string | null, overdue: boolean): TagihanStatus {
  const v = (value ?? '').toLowerCase();
  if (/lunas|settle|success|capture|berhasil/.test(v) && !/tidak|belum/.test(v)) return 'lunas';
  if (/proses|pending/.test(v)) return 'diproses';
  if (/kadaluarsa|kedaluwarsa|expire|batal|cancel|fail|gagal|deny|ditolak/.test(v)) return 'gagal';
  return overdue ? 'terlambat' : 'menunggu';
}

function toJenis(value: string | null): TagihanJenis {
  return /deposit|tambah|denda|lain|extra/i.test(value ?? '') ? 'tambahan' : 'sewa';
}

const COST_ROWS: [string, string][] = [
  ['biaya_sewa', 'Sewa Pokok Kamar'],
  ['biaya_listrik_air', 'Pemakaian Listrik & Air'],
  ['biaya_kebersihan_keamanan', 'Iuran Kebersihan & Keamanan'],
];

function toItems(raw: Raw): TagihanItem[] {
  const rincian = get(raw, 'rincian_biaya');
  if (isRaw(rincian)) {
    const rows: TagihanItem[] = COST_ROWS.map(([key, label]) => ({ label, note: null, amount: pickNumber(rincian, [key]) ?? 0 })).filter(
      (r) => r.amount !== 0,
    );
    const diskon = pickNumber(rincian, ['diskon']) ?? 0;
    if (diskon) rows.push({ label: 'Diskon', note: null, amount: -Math.abs(diskon) });
    return rows;
  }
  const list = ['items', 'rincian', 'detail'].map((k) => get(raw, k)).find(Array.isArray);
  if (!list) return [];
  return list.filter(isRaw).map((it) => ({
    label: pickString(it, ['label', 'nama', 'keterangan']) ?? 'Item tagihan',
    note: pickString(it, ['catatan', 'note']),
    amount: pickNumber(it, ['nominal', 'jumlah', 'amount']) ?? 0,
  }));
}

export function toTransaction(raw: unknown): PaymentTransaction | null {
  if (!isRaw(raw)) return null;
  return {
    orderId: pickString(raw, ['order_id']),
    method: pickString(raw, ['metode_pembayaran']),
    vaNumber: pickString(raw, ['nomor_va']),
    bank: pickString(raw, ['bank']),
    qrUrl: pickString(raw, ['qr_code_url']),
    deeplinkUrl: pickString(raw, ['deeplink_url']),
    amount: pickNumber(raw, ['nominal']),
    status: pickString(raw, ['status_transaksi']),
    expiresAt: pickString(raw, ['waktu_kadaluarsa']),
  };
}

export function toTagihan(raw: Raw): Tagihan {
  const items = toItems(raw);
  const itemsTotal = items.reduce((sum, it) => sum + it.amount, 0);
  const roomNumber = pickString(raw, ['kamar_nomor']);
  const transaction = toTransaction(get(raw, 'transaksi_terakhir'));
  const overdue = pickBool(raw, ['jatuh_tempo.is_terlewat']);
  return {
    id: pickString(raw, ['id']) ?? '',
    invoiceNumber: pickString(raw, ['nomor_invoice', 'nomor_tagihan']) ?? '-',
    transactionId: transaction?.orderId ?? pickString(raw, ['nomor_tagihan']),
    status: toStatus(pickString(raw, ['status']), overdue),
    jenis: toJenis(pickString(raw, ['jenis'])),
    title: pickString(raw, ['keterangan']) ?? 'Tagihan Sewa Kamar',
    kosId: pickString(raw, ['kost.kost_id']),
    kosName: pickString(raw, ['kost.nama_kost', 'nama_kost']),
    roomName: roomNumber ? (/^kamar/i.test(roomNumber) ? roomNumber : `Kamar ${roomNumber}`) : null,
    roomNumber: roomNumber ? roomNumber.replace(/^kamar\s*/i, '') : null,
    periodStart: pickString(raw, ['periode_sewa.mulai']),
    periodEnd: pickString(raw, ['periode_sewa.selesai']),
    dueDate: pickString(raw, ['jatuh_tempo.tanggal', 'jatuh_tempo']),
    paidAt: pickString(raw, ['tanggal_bayar']),
    paymentMethod: pickString(raw, ['metode_pembayaran']) ?? transaction?.method ?? null,
    items,
    total: pickNumber(raw, ['rincian_biaya.total_tagihan', 'nominal_total', 'total_tagihan']) ?? itemsTotal,
    note: pickString(raw, ['catatan']),
    autoDebit: pickBool(raw, ['auto_debit']),
    transaction,
  };
}

export function toTagihanOrNull(body: unknown): Tagihan | null {
  const data = unwrap(body);
  return isRaw(data) ? toTagihan(data) : null;
}

export function toRiwayat(body: unknown): RiwayatResult {
  const root = isRaw(body) ? body : {};
  const list = Array.isArray(root.data) ? root.data : [];
  const items = list.filter(isRaw).map(toTagihan);
  const stats = isRaw(root.statistik) ? root.statistik : {};
  const summary: RiwayatSummary = {
    totalPaid: pickNumber(stats, ['total_akumulasi']),
    averageMonthly: pickNumber(stats, ['rata_rata_bulanan']),
    paidCount: pickNumber(stats, ['total_kuitansi']),
  };
  const meta = isRaw(root.meta) ? root.meta : {};
  return {
    items,
    summary,
    page: pickNumber(meta, ['current_page']) ?? 1,
    lastPage: pickNumber(meta, ['last_page']) ?? 1,
    total: pickNumber(meta, ['total']) ?? items.length,
  };
}

export function toCheckout(body: unknown): CheckoutResult {
  const root = isRaw(body) ? body : {};
  return {
    tagihan: isRaw(root.tagihan) ? toTagihan(root.tagihan) : null,
    transaction: toTransaction(root.transaksi),
  };
}

export function toKuitansi(body: unknown): KuitansiData {
  const root = isRaw(body) ? body : {};
  return {
    receipt: isRaw(root.kuitansi) ? toTagihan(root.kuitansi) : null,
    detail: isRaw(root.detail) ? toTagihan(root.detail) : null,
  };
}
