import { formatDateLong } from '@/shared/utils/date';
import { formatRupiah } from '@/shared/utils/format-currency';
import { STATUS_META, methodMeta, periodText } from '@/features/tagihan/components/tagihan-labels';
import type { KuitansiData } from '@/features/tagihan/types/tagihan.type';

const esc = (v: string) => v.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

const STYLE = `
  body{font-family:system-ui,-apple-system,"Segoe UI",sans-serif;color:#131b2e;margin:0;padding:40px;background:#fff}
  .doc{max-width:720px;margin:0 auto}
  header{display:flex;justify-content:space-between;align-items:flex-start;border-bottom:3px solid #00685f;padding-bottom:16px}
  h1{margin:0;font-size:24px}
  .brand{color:#00685f;font-weight:800;font-size:20px}
  .muted{color:#6d7a77;font-size:13px}
  .badge{display:inline-block;padding:4px 12px;border-radius:999px;font-size:12px;font-weight:700;background:#eaedff}
  .lunas{background:#6cf8bb;color:#00714d}
  dl{display:grid;grid-template-columns:180px 1fr;gap:8px 16px;margin:24px 0;font-size:14px}
  dt{color:#6d7a77}
  table{width:100%;border-collapse:collapse;font-size:14px}
  td{padding:10px 0;border-bottom:1px solid #e2e8f0}
  td:last-child{text-align:right;font-weight:600}
  .total td{border-bottom:none;font-size:18px;font-weight:800;color:#00685f;padding-top:16px}
  footer{margin-top:32px;font-size:12px;color:#6d7a77}
  @media print{body{padding:0}}
`;

export function renderKuitansi(tab: Window, data: KuitansiData) {
  const t = data.detail ?? data.receipt;
  if (!t) throw new Error('Data kuitansi tidak ditemukan.');
  const paid = t.status === 'lunas';
  const rows = t.items.length ? t.items : [{ label: t.title, note: null, amount: t.total }];
  const info: [string, string | null][] = [
    ['No. Invoice', t.invoiceNumber],
    ['ID Transaksi', t.transactionId],
    ['Kos', t.kosName],
    ['Kamar', t.roomName],
    ['Periode Sewa', periodText(t)],
    ['Jatuh Tempo', formatDateLong(t.dueDate)],
    ['Tanggal Bayar', formatDateLong(t.paidAt)],
    ['Metode Pembayaran', t.paymentMethod ? methodMeta(t.paymentMethod).label : null],
  ];

  const html = `<!doctype html><html lang="id"><head><meta charset="utf-8"><title>${paid ? 'Kuitansi' : 'Tagihan'} ${esc(t.invoiceNumber)}</title><style>${STYLE}</style></head>
<body><div class="doc">
<header><div><div class="brand">HuniYuk</div><h1>${paid ? 'Kuitansi Pembayaran Sewa' : 'Tagihan Sewa Kamar'}</h1></div>
<span class="badge ${paid ? 'lunas' : ''}">${esc(STATUS_META[t.status].label)}</span></header>
<dl>${info.filter(([, v]) => v).map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v ?? '')}</dd>`).join('')}</dl>
<table>${rows.map((r) => `<tr><td>${esc(r.label)}</td><td>${r.amount < 0 ? '-' : ''}${esc(formatRupiah(Math.abs(r.amount)))}</td></tr>`).join('')}
<tr class="total"><td>Total</td><td>${esc(formatRupiah(t.total))}</td></tr></table>
<footer>Dokumen ini dibuat otomatis oleh sistem HuniYuk${t.note ? ` • ${esc(t.note)}` : ''}.</footer>
</div><script>window.onload=function(){window.print()}</script></body></html>`;

  tab.document.open();
  tab.document.write(html);
  tab.document.close();
}
