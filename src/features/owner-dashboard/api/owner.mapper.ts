import { PATHS } from '@/shared/config/paths';
import { daysUntil, formatDateLong, formatTime } from '@/shared/utils/date';
import { formatRupiah } from '@/shared/utils/format-currency';
import { kategoriMeta, type LaporanApi } from '@/features/laporan-kerusakan';
import { normalizeRoomNumber } from '@/features/owner-dashboard/api/report.mapper';
import type { Tagihan } from '@/features/tagihan';
import type { Incident, OwnerStat } from '@/features/owner-dashboard/types/owner-dashboard.type';

const ICON_CLASS: Record<LaporanApi['status'], string> = {
  menunggu: 'bg-danger-soft/60 text-danger',
  dalam_proses: 'bg-surface-highest text-brand',
  selesai: 'bg-mint-bright/50 text-brand-green',
  ditolak: 'bg-surface-mid text-body',
  draft: 'bg-surface-mid text-body',
};

function incidentStatus(l: LaporanApi): Incident['status'] {
  const teknisi = l.teknisi?.nama_teknisi;
  switch (l.status) {
    case 'menunggu':
      return { label: 'Menunggu Konfirmasi Owner', tone: 'danger', icon: 'material-symbols:priority-high' };
    case 'dalam_proses':
      return { label: teknisi ? `Ditangani ${teknisi}` : 'Sedang Ditangani', tone: 'sage', dot: true };
    case 'selesai':
      return { label: 'Selesai Diperbaiki', tone: 'success', icon: 'material-symbols:check-circle' };
    default:
      return { label: 'Ditolak', tone: 'neutral', icon: 'material-symbols:block' };
  }
}

export function toIncident(l: LaporanApi): Incident {
  const num = normalizeRoomNumber(l.kamar_nomor);
  const room = [num ? `Kamar ${num}` : null, l.kost?.nama_kost].filter(Boolean).join(' • ');
  return {
    id: l.id,
    icon: kategoriMeta(l.kategori).icon,
    iconClass: ICON_CLASS[l.status] ?? ICON_CLASS.draft,
    room: room || 'Area Umum Kos',
    tenant: l.pelapor?.name ?? 'Penghuni',
    title: l.judul,
    time: [formatDateLong(l.created_at), formatTime(l.created_at)].filter(Boolean).join(', ') || '-',
    status: incidentStatus(l),
    actions:
      l.status === 'menunggu'
        ? [
            { label: 'Tugaskan Tukang', variant: 'primary', intent: 'assign' },
            { label: 'Tolak', variant: 'danger', intent: 'reject' },
          ]
        : l.status === 'dalam_proses'
          ? [{ label: 'Tandai Selesai', variant: 'green', icon: 'material-symbols:check', intent: 'complete' }]
          : undefined,
    footnote: l.status === 'selesai' && l.teknisi?.nama_teknisi ? `Teknisi: ${l.teknisi.nama_teknisi}` : undefined,
    done: l.status === 'selesai' || l.status === 'ditolak',
  };
}

const unpaid = (t: Tagihan) => t.status !== 'lunas' && t.status !== 'gagal';

export function dueSoonCount(tagihan: Tagihan[]) {
  return tagihan.filter((t) => {
    const d = daysUntil(t.dueDate);
    return unpaid(t) && d !== null && d >= 0 && d <= 3;
  }).length;
}

export function buildOwnerStats(tagihan: Tagihan[], laporan: LaporanApi[]): OwnerStat[] {
  const tenants = new Set(tagihan.map((t) => `${t.kosId ?? t.kosName}-${t.roomNumber}`)).size;
  const kos = new Set(tagihan.map((t) => t.kosId ?? t.kosName).filter(Boolean)).size;
  const paid = tagihan.filter((t) => t.status === 'lunas').length;
  const open = tagihan.filter(unpaid);
  const openTotal = open.reduce((s, t) => s + t.total, 0);
  const paidPct = tagihan.length ? Math.round((paid / tagihan.length) * 1000) / 10 : 0;
  const waiting = laporan.filter((l) => l.status === 'menunggu').length;

  return [
    {
      id: 'penghuni',
      icon: 'material-symbols:groups-outline',
      tone: 'teal',
      badge: { label: `${kos} Kos`, tone: 'info' },
      label: 'Kamar Tertagih',
      value: `${tenants} Kamar`,
      note: 'Kamar dengan tagihan sewa terbit',
      noteIcon: 'material-symbols:stacks-outline',
      footer: { type: 'tag', label: `Total ${tagihan.length} tagihan` },
    },
    {
      id: 'lunas',
      icon: 'material-symbols:check-circle-outline',
      tone: 'mintSoft',
      badge: { label: `${paidPct}% Lunas`, tone: 'success' },
      label: 'Tagihan Lunas',
      value: `${paid} Tagihan`,
      valueClass: 'text-brand-green',
      note: 'Sudah dibayar penghuni',
      footer: { type: 'progress', percent: paidPct, left: 'Tingkat Pelunasan', right: `${paid}/${tagihan.length}` },
    },
    {
      id: 'belum',
      icon: 'material-symbols:receipt-long-outline',
      tone: 'teal',
      badge: { label: open.length ? 'Belum Dibayar' : 'Semua Lunas', tone: open.length ? 'solid' : 'success' },
      label: 'Tagihan Berjalan',
      value: `${open.length} Tagihan`,
      valueClass: 'text-brand',
      note: `Total ${formatRupiah(openTotal)}`,
      footer: { type: 'tag', label: `${dueSoonCount(tagihan)} jatuh tempo ≤ 3 hari` },
    },
    {
      id: 'laporan',
      icon: 'material-symbols:pending-actions',
      tone: 'danger',
      badge: waiting ? { label: 'Perlu Respon Segera', tone: 'critical', dot: true } : { label: 'Tidak Ada Antrean', tone: 'success' },
      label: 'Laporan Kerusakan',
      value: `${waiting} Laporan Baru`,
      note: 'Menunggu konfirmasi Anda',
      footer: { type: 'button', label: 'Tinjau Laporan', href: PATHS.ownerReports },
    },
  ];
}
