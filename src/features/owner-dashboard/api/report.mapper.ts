import { resolveAssetUrl } from '@/shared/utils/asset-url';
import { formatDateLong, formatTime, timeAgo } from '@/shared/utils/date';
import { KATEGORI_OPTIONS, type LaporanApi } from '@/features/laporan-kerusakan';
import type { ReportCardData, ReportStatus } from '@/features/owner-dashboard/types/owner-report.type';

export const REPORT_STATUS: Record<ReportStatus, { label: string; pill: string; header: string; icon: string }> = {
  menunggu: { label: 'Menunggu Konfirmasi', pill: 'bg-danger-soft text-danger-ink', header: 'bg-surface-low', icon: 'material-symbols:circle' },
  dalam_proses: { label: 'Sedang Dikerjakan (On Progress)', pill: 'bg-aqua/60 text-on-aqua', header: 'bg-teal-50', icon: 'material-symbols:construction' },
  selesai: { label: 'Selesai Diperbaiki', pill: 'bg-mint-bright/60 text-on-mint', header: 'bg-mint-bright/20', icon: 'material-symbols:check-circle-outline' },
  ditolak: { label: 'Ditolak', pill: 'bg-surface-high text-body', header: 'bg-surface-low', icon: 'material-symbols:block' },
};

const dateTime = (v: string | null | undefined) => [formatDateLong(v), formatTime(v)].filter(Boolean).join(', ');

function metaLine(l: LaporanApi): { icon: string; text: string } {
  const t = l.teknisi;
  if (l.status === 'selesai') {
    const by = t?.nama_teknisi ? ` oleh ${t.nama_teknisi}` : '';
    return { icon: 'material-symbols:done-all', text: `Selesai: ${dateTime(t?.tanggal_selesai ?? l.updated_at) || '-'}${by}` };
  }
  if (l.status === 'dalam_proses' && t?.jadwal_perbaikan) return { icon: 'material-symbols:calendar-today-outline', text: `Jadwal Teknisi: ${dateTime(t.jadwal_perbaikan)}` };
  return { icon: 'material-symbols:schedule-outline', text: `Dilaporkan: ${timeAgo(l.created_at) ?? '-'}` };
}

export function toReportCard(l: LaporanApi): ReportCardData {
  const kategori = KATEGORI_OPTIONS.find((k) => k.value === l.kategori);
  const status = (l.status === 'draft' ? 'menunggu' : l.status) as ReportStatus;
  return {
    id: l.id,
    ticket: l.nomor_tiket ?? l.id.slice(0, 8).toUpperCase(),
    room: l.kamar_nomor?.trim() || '—',
    roomLabel: [l.kamar_nomor ? `Kamar ${l.kamar_nomor}` : null, l.kost?.nama_kost].filter(Boolean).join(' • ') || 'Unit kos',
    tenant: l.pelapor?.name ?? 'Penghuni',
    tenantPhone: l.pelapor?.phone_number ?? null,
    status,
    meta: metaLine(l),
    priorityHigh: l.prioritas === 'tinggi' || l.prioritas === 'darurat',
    priorityLabel: l.prioritas === 'darurat' ? 'Prioritas Darurat' : 'Prioritas Tinggi',
    category: l.kategori,
    categoryLabel: (kategori?.label ?? l.kategori.replace(/_/g, ' ')).toUpperCase(),
    categoryIcon: kategori?.icon ?? 'material-symbols:build-outline',
    title: l.judul,
    description: l.deskripsi,
    note: l.teknisi?.catatan_penanganan ?? null,
    technician: l.teknisi?.nama_teknisi ?? null,
    schedule: l.teknisi?.jadwal_perbaikan ? dateTime(l.teknisi.jadwal_perbaikan) : null,
    photos: (l.bukti_files ?? [])
      .map((f) => ({ url: resolveAssetUrl(f.file_url) ?? '', name: f.file_name }))
      .filter((f) => f.url),
    searchText: `${l.kamar_nomor ?? ''} ${l.pelapor?.name ?? ''} ${l.judul} ${l.nomor_tiket ?? ''} ${l.kost?.nama_kost ?? ''}`.toLowerCase(),
  };
}
