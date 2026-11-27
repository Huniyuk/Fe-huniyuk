import { PATHS } from '@/shared/config/paths';
import { daysUntil, formatDateLong, formatDateShort, formatMonthYear } from '@/shared/utils/date';
import { KATEGORI_OPTIONS, type LaporanApi, type LaporanCounters } from '@/features/laporan-kerusakan';
import { METODE_OPTIONS, STATUS_META, methodMeta, periodText, type Tagihan } from '@/features/tagihan';
import type { KosDetail } from '@/features/kos-detail';
import type { BadgeTone } from '@/shared/components/ui/Badge';
import type { ActivityItem, Bill, ImportantInfo, RoomDetail, StatItem } from '@/features/tenant-dashboard/types/tenant-dashboard.type';

const LAPORAN_STATUS: Record<LaporanApi['status'], { label: string; tone: BadgeTone }> = {
  draft: { label: 'Draf', tone: 'neutral' },
  menunggu: { label: 'Menunggu', tone: 'danger' },
  dalam_proses: { label: 'Sedang Ditangani', tone: 'info' },
  selesai: { label: 'Selesai', tone: 'success' },
  ditolak: { label: 'Ditolak', tone: 'neutral' },
};

const ticketLabel = (l: LaporanApi) => (l.nomor_tiket ? ` - Tiket #${l.nomor_tiket}` : '');
const kategoriIcon = (v: string) => KATEGORI_OPTIONS.find((k) => k.value === v)?.icon ?? 'material-symbols:build-circle-outline';

function leaseProgress(t: Tagihan | null) {
  if (!t?.periodStart || !t.periodEnd) return null;
  const start = new Date(t.periodStart).getTime();
  const end = new Date(t.periodEnd).getTime();
  const left = daysUntil(t.periodEnd) ?? 0;
  const percent = end > start ? Math.min(100, Math.max(0, Math.round(((Date.now() - start) / (end - start)) * 100))) : 0;
  return { left, percent };
}

export function buildStats(t: Tagihan | null, counters: LaporanCounters | null, latestActive: LaporanApi | null, kos: KosDetail | null): StatItem[] {
  const lease = leaseProgress(t);
  const activeTickets = (counters?.sedang_diproses ?? 0) + (counters?.menunggu ?? 0);
  const billStatus = t ? STATUS_META[t.status] : null;
  const category = kos?.specs.find((s) => s.label === 'Kategori')?.value;

  return [
    {
      id: 'status',
      icon: 'material-symbols:king-bed',
      tone: 'teal',
      badge: t ? { label: 'Aktif', tone: 'success', dot: true, weight: 'medium' } : { label: 'Belum Ada Data', tone: 'neutral' },
      label: 'Status Kamar',
      value: t ? 'Aktif Menyewa' : 'Belum Ada Sewa Aktif',
      valueSize: 'md',
      description: t ? [t.kosName, t.roomName].filter(Boolean).join(' • ') || 'Data kamar dari tagihan aktif' : 'Data kamar muncul setelah pengelola menerbitkan tagihan.',
      footer: { type: 'tag', label: category ?? 'Penghuni HuniYuk' },
    },
    {
      id: 'lease',
      icon: 'material-symbols:schedule-outline',
      tone: 'indigo',
      meta: t && periodText(t) ? `Periode ${periodText(t)}` : undefined,
      label: 'Sisa Masa Sewa',
      value: lease ? (lease.left > 0 ? `${lease.left} Hari Lagi` : 'Periode Berakhir') : '-',
      valueSize: 'lg',
      description: t?.periodEnd ? `Berakhir: ${formatDateLong(t.periodEnd)}` : 'Periode sewa belum tersedia',
      footer: {
        type: 'progress',
        percent: lease?.percent ?? 0,
        caption: `Terlewati: ${lease?.percent ?? 0}%`,
        link: { label: 'Lihat Tagihan →', href: PATHS.tenantBilling },
      },
    },
    {
      id: 'bill',
      icon: 'material-symbols:receipt-long-outline',
      tone: 'danger',
      badge: billStatus ? { label: billStatus.label, tone: billStatus.tone } : { label: 'Tidak Ada Tagihan', tone: 'success' },
      label: 'Tagihan Aktif',
      amount: t?.total ?? 0,
      valueSize: 'lg',
      highlight: Boolean(t && t.status !== 'lunas'),
      description: t?.dueDate ? `Jatuh tempo ${formatDateLong(t.dueDate)}` : 'Semua tagihan sudah lunas',
      footer: { type: 'link', label: t ? 'Bayar Sekarang' : 'Riwayat Pembayaran', href: t ? PATHS.tenantBilling : PATHS.tenantBillingHistory, icon: 'material-symbols:arrow-forward', bold: true },
    },
    {
      id: 'ticket',
      icon: 'material-symbols:construction',
      tone: 'sage',
      badge: activeTickets ? { label: 'Sedang Ditangani', tone: 'info', dot: true } : { label: 'Tidak Ada', tone: 'neutral' },
      label: 'Tiket Layanan Aktif',
      value: `${activeTickets} Laporan Aktif`,
      valueSize: 'md',
      description: latestActive?.judul ?? 'Tidak ada laporan yang sedang diproses',
      footer: { type: 'link', label: 'Lihat Daftar Laporan', href: PATHS.tenantComplaints, icon: 'material-symbols:open-in-new' },
    },
  ];
}

export function buildRoom(t: Tagihan | null, kos: KosDetail | null): RoomDetail | null {
  if (!t && !kos) return null;
  const name = kos?.name ?? t?.kosName ?? 'Kos Saya';
  return {
    number: t?.roomNumber ?? '-',
    photo: kos?.photos[0]?.src ?? null,
    photoAlt: `Foto ${name}`,
    verifiedLabel: kos?.verified ? 'Terverifikasi HuniYuk' : 'Menunggu Verifikasi',
    category: kos?.specs.find((s) => s.label === 'Kategori')?.value ?? 'Kos',
    name,
    address: kos?.address ?? 'Alamat belum tersedia',
    facilities: (kos?.facilities ?? []).map((f) => ({ icon: f.icon, label: f.title })),
  };
}

export function buildImportantInfo(kos: KosDetail | null): ImportantInfo | null {
  if (!kos) return null;
  return { kosId: kos.id, kosName: kos.name, address: kos.address, description: kos.description };
}

export function buildBill(t: Tagihan | null): Bill | null {
  if (!t || t.status === 'lunas') return null;
  return {
    period: formatMonthYear(t.periodStart) ?? 'Tagihan Aktif',
    dueLabel: t.dueDate ? `Jatuh tempo ${formatDateShort(t.dueDate)}` : STATUS_META[t.status].label,
    items: t.items.length ? t.items.map((i) => ({ label: i.label, amount: i.amount })) : [{ label: t.title, amount: t.total }],
    paymentMethods: METODE_OPTIONS.map((m) => m.label.replace(' Virtual Account', ' VA').replace(' Instant Pay', '')),
    note: 'Terverifikasi otomatis 24/7 tanpa perlu kirim struk fisik.',
  };
}

export function buildActivities(laporan: LaporanApi[], payments: Tagihan[]): ActivityItem[] {
  const reports = laporan.map((l) => ({
    at: l.created_at ?? '',
    item: {
      id: `lap-${l.id}`,
      icon: kategoriIcon(l.kategori),
      tone: 'indigoSage' as const,
      title: `${l.judul}${ticketLabel(l)}`,
      time: formatDateLong(l.created_at) ?? '-',
      description: l.deskripsi,
      status: LAPORAN_STATUS[l.status] ?? LAPORAN_STATUS.menunggu,
    },
  }));
  const paid = payments.map((p) => ({
    at: p.paidAt ?? '',
    item: {
      id: `pay-${p.id}`,
      icon: 'material-symbols:check-circle-outline',
      tone: 'mint' as const,
      title: `Pembayaran ${p.title} - Berhasil`,
      time: formatDateLong(p.paidAt) ?? '-',
      description: `Lunas via ${methodMeta(p.paymentMethod).label} • ${p.invoiceNumber}`,
      amount: p.total,
      amountNote: 'Lunas',
    },
  }));
  return [...reports, ...paid]
    .sort((a, b) => b.at.localeCompare(a.at))
    .slice(0, 4)
    .map((x) => x.item);
}
