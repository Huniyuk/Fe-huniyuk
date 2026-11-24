import { formatDateLong, formatTime } from '@/shared/utils/date';
import { KATEGORI_OPTIONS, type LaporanApi, type LaporanCounters } from '@/features/laporan-kerusakan';
import type { Complaint, ComplaintCounts, ComplaintStatus } from '@/features/tenant-complaint/types/complaint.type';

const STATUS: Record<LaporanApi['status'], ComplaintStatus> = {
  dalam_proses: 'Dalam Proses',
  menunggu: 'Menunggu',
  selesai: 'Selesai',
  draft: 'Draf',
  ditolak: 'Ditolak',
};

const kategoriLabel = (value: string) => KATEGORI_OPTIONS.find((k) => k.value === value)?.label ?? value.replace(/_/g, ' ');

function meta(raw: LaporanApi): { icon: string; text: string } {
  const t = raw.teknisi;
  if (raw.status === 'selesai') return { icon: 'material-symbols:check-circle-outline-rounded', text: t?.catatan_penanganan || 'Perbaikan selesai' };
  if (t?.jadwal_perbaikan) return { icon: 'material-symbols:schedule-outline', text: `Kunjungan: ${formatDateLong(t.jadwal_perbaikan)}` };
  if (t?.nama_teknisi) return { icon: 'material-symbols:engineering-outline', text: t.nama_teknisi };
  if (raw.status === 'ditolak') return { icon: 'material-symbols:info-outline', text: t?.catatan_penanganan || 'Ditolak pengelola' };
  if (raw.bukti_count > 0) return { icon: 'material-symbols:photo-library-outline', text: `${raw.bukti_count} bukti terlampir` };
  return { icon: 'material-symbols:hourglass-top', text: 'Menunggu tindak lanjut' };
}

function dateText(raw: LaporanApi) {
  if (raw.status === 'selesai' && raw.teknisi?.tanggal_selesai) return `Selesai pada: ${formatDateLong(raw.teknisi.tanggal_selesai)}`;
  return [formatDateLong(raw.created_at), formatTime(raw.created_at)].filter(Boolean).join(', ') || '-';
}

export function toComplaint(raw: LaporanApi): Complaint {
  const status = STATUS[raw.status] ?? 'Menunggu';
  const m = meta(raw);
  return {
    id: raw.nomor_tiket ?? raw.id.slice(0, 8).toUpperCase(),
    title: raw.judul,
    category: [kategoriLabel(raw.kategori), raw.kamar_nomor ? `Kamar ${raw.kamar_nomor}` : null].filter(Boolean).join(' • '),
    categoryTone: status === 'Dalam Proses' ? 'teal' : 'neutral',
    status,
    showDot: status === 'Menunggu',
    description: raw.deskripsi,
    date: dateText(raw),
    metaIcon: m.icon,
    metaText: m.text,
    buttonLabel: status === 'Selesai' ? 'Detail Riwayat' : 'Lihat Detail',
    isPrimaryButton: status === 'Dalam Proses',
  };
}

export const toCounts = (c: LaporanCounters): ComplaintCounts => ({ processing: c.sedang_diproses, waiting: c.menunggu, completed: c.selesai });
