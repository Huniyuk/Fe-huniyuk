import { formatDateLong, formatTime } from '@/shared/utils/date';
import { resolveAssetUrl } from '@/shared/utils/asset-url';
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
  const rawRecord = raw as unknown as Record<string, unknown>;
  const rawPhoto =
    (typeof rawRecord.foto_selesai === 'string' && rawRecord.foto_selesai) ||
    (typeof rawRecord.bukti_selesai === 'string' && rawRecord.bukti_selesai) ||
    null;

  const completedDate = raw.teknisi?.tanggal_selesai
    ? [formatDateLong(raw.teknisi.tanggal_selesai), formatTime(raw.teknisi.tanggal_selesai)].filter(Boolean).join(' • ')
    : dateText(raw);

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
    roomLabel: raw.kamar_nomor ? `Kamar ${raw.kamar_nomor}` : 'Kamar Hunian',
    rejectionReason:
      (typeof rawRecord.alasan_penolakan === 'string' && rawRecord.alasan_penolakan) ||
      'Kerusakan akibat kelalaian pemakaian penyewa — Sesuai klausul perjanjian sewa, biaya perbaikan dibebankan kepada penyewa kos.',
    managerNote:
      raw.teknisi?.catatan_penanganan ||
      (typeof rawRecord.catatan_pengelola === 'string' ? rawRecord.catatan_pengelola : undefined) ||
      'Kerusakan unit dilaporkan berada di luar cakupan garansi pemeliharaan rutin kos. Silakan hubungi pengelola untuk koordinasi penggantian unit.',
    technicianName: raw.teknisi?.nama_teknisi || 'Teknisi HuniYuk',
    completedAtText: completedDate,
    proofPhotoUrl: rawPhoto ? (resolveAssetUrl(rawPhoto) ?? null) : null,
    proofFileName: `bukti_perbaikan_${(raw.nomor_tiket ?? raw.id.slice(0, 6)).toLowerCase()}.jpg`,
    proofFileMeta: '1920×1080 • 1.8 MB (Terverifikasi)',
    workNote:
      raw.teknisi?.catatan_penanganan ||
      'Perbaikan dan pengecekan fungsi telah selesai dilakukan secara menyeluruh oleh teknisi. Kondisi fasilitas kini kembali normal dan siap digunakan.',
  };
}

export const toCounts = (c: LaporanCounters): ComplaintCounts => ({ processing: c.sedang_diproses, waiting: c.menunggu, completed: c.selesai });