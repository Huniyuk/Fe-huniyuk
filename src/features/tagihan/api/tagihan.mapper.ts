import type { CheckoutResult, Raw, RiwayatResult, RiwayatSummary, Tagihan, TagihanItem, TagihanJenis, TagihanStatus } from '@/features/tagihan/types/tagihan.type';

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

function toStatus(value: string | null): TagihanStatus {
  const v = (value ?? '').toLowerCase();
  if (/unpaid|belum|pending|menunggu|tidak_lunas|tidak lunas/.test(v)) return 'menunggu';
  if (/lunas|paid|settle|success|capture|berhasil/.test(v)) return 'lunas';
  if (/telat|terlambat|overdue|lewat/.test(v)) return 'terlambat';
  if (/gagal|fail|expire|cancel|deny|batal|ditolak/.test(v)) return 'gagal';
  return 'menunggu';
}

function toJenis(value: string | null): TagihanJenis {
  return /deposit|tambah|denda|lain|extra/i.test(value ?? '') ? 'tambahan' : 'sewa';
}

function toItems(raw: Raw): TagihanItem[] {
  const list = ['items', 'rincian', 'rincian_tagihan', 'detail', 'details', 'komponen'].map((k) => get(raw, k)).find(Array.isArray);
  if (!list) return [];
  return list.filter(isRaw).map((it) => ({
    label: pickString(it, ['label', 'nama', 'nama_item', 'keterangan', 'deskripsi', 'name']) ?? 'Item tagihan',
    note: pickString(it, ['catatan', 'note', 'sub_keterangan', 'detail']),
    amount: pickNumber(it, ['nominal', 'jumlah', 'harga', 'amount', 'total', 'subtotal']) ?? 0,
  }));
}

export function toTagihan(raw: Raw): Tagihan {
  const items = toItems(raw);
  const itemsTotal = items.reduce((sum, it) => sum + it.amount, 0);
  const roomNumber = pickString(raw, ['kamar_nomor', 'nomor_kamar', 'kamar.nomor', 'kamar.nomor_kamar', 'kamar.nama', 'kamar']);
  return {
    id: pickString(raw, ['id', 'tagihan_id', 'uuid']) ?? '',
    invoiceNumber: pickString(raw, ['nomor_invoice', 'no_invoice', 'nomor_tagihan', 'invoice_number', 'kode_tagihan', 'kode', 'order_id']) ?? '-',
    transactionId: pickString(raw, ['transaction_id', 'kode_transaksi', 'id_transaksi', 'pembayaran.transaction_id', 'order_id']),
    status: toStatus(pickString(raw, ['status', 'status_pembayaran', 'status_tagihan', 'pembayaran.status'])),
    jenis: toJenis(pickString(raw, ['jenis', 'jenis_tagihan', 'tipe', 'kategori', 'type'])),
    title: pickString(raw, ['judul', 'nama_tagihan', 'keterangan', 'deskripsi', 'title']) ?? 'Tagihan Sewa Kamar',
    kosId: pickString(raw, ['kost_id', 'kost.kost_id', 'kost.id', 'kos_id']),
    kosName: pickString(raw, ['kost.nama_kost', 'nama_kost', 'kos.nama', 'kost.nama']),
    roomName: roomNumber ? (/^kamar/i.test(roomNumber) ? roomNumber : `Kamar ${roomNumber}`) : null,
    roomNumber: roomNumber ? roomNumber.replace(/^kamar\s*/i, '') : null,
    periodStart: pickString(raw, ['periode_mulai', 'periode_awal', 'periode_start', 'tanggal_mulai', 'start_date']),
    periodEnd: pickString(raw, ['periode_selesai', 'periode_akhir', 'periode_end', 'tanggal_selesai', 'end_date']),
    dueDate: pickString(raw, ['jatuh_tempo', 'tanggal_jatuh_tempo', 'due_date', 'batas_pembayaran']),
    paidAt: pickString(raw, ['tanggal_bayar', 'dibayar_pada', 'paid_at', 'tanggal_pembayaran', 'pembayaran.paid_at', 'settlement_time']),
    paymentMethod: pickString(raw, ['metode_pembayaran', 'payment_type', 'metode', 'pembayaran.metode', 'pembayaran.payment_type', 'channel']),
    items,
    total: pickNumber(raw, ['total', 'total_tagihan', 'total_bayar', 'total_pembayaran', 'nominal', 'jumlah', 'amount', 'gross_amount']) ?? itemsTotal,
    note: pickString(raw, ['catatan', 'note', 'keterangan_tambahan']),
    autoDebit: pickBool(raw, ['auto_debit', 'is_auto_debit', 'auto_debit_aktif']),
  };
}

export function toTagihanOrNull(body: unknown): Tagihan | null {
  const data = unwrap(body);
  const raw = Array.isArray(data) ? data.find(isRaw) : data;
  return isRaw(raw) ? toTagihan(raw) : null;
}

export function toRiwayat(body: unknown): RiwayatResult {
  const data = unwrap(body);
  const list = Array.isArray(data) ? data : isRaw(data) && Array.isArray(data.data) ? data.data : [];
  const items = list.filter(isRaw).map(toTagihan);
  const root = isRaw(body) ? body : {};
  const summaryRaw = ['summary', 'ringkasan', 'statistik', 'counters'].map((k) => get(root, k)).find(isRaw) ?? {};
  const summary: RiwayatSummary = {
    totalPaid: pickNumber(summaryRaw, ['total_dibayar', 'total_paid', 'total']),
    averageMonthly: pickNumber(summaryRaw, ['rata_rata', 'rata_rata_bulanan', 'average', 'average_monthly']),
    paidCount: pickNumber(summaryRaw, ['jumlah_lunas', 'total_lunas', 'paid_count', 'lunas']),
  };
  const meta = ['meta', 'pagination'].map((k) => get(root, k)).find(isRaw) ?? (isRaw(data) ? data : {});
  return {
    items,
    summary,
    page: pickNumber(meta, ['current_page', 'page']) ?? 1,
    lastPage: pickNumber(meta, ['last_page', 'total_pages']) ?? 1,
    total: pickNumber(meta, ['total']) ?? items.length,
  };
}

export function toCheckout(body: unknown): CheckoutResult {
  const root = isRaw(body) ? body : {};
  const data = isRaw(root.data) ? root.data : root;
  return {
    redirectUrl: pickString(data, ['redirect_url', 'payment_url', 'snap_redirect_url', 'url']) ?? pickString(root, ['redirect_url', 'payment_url']),
    token: pickString(data, ['snap_token', 'token']) ?? pickString(root, ['snap_token', 'token']),
  };
}

export function toFileUrl(body: unknown): string | null {
  const root = isRaw(body) ? body : {};
  const data = isRaw(root.data) ? root.data : root;
  return pickString(data, ['url', 'file_url', 'kuitansi_url', 'pdf_url', 'download_url']);
}
