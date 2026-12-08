import { resolveAssetUrl } from '@/shared/utils/asset-url';
import { formatRupiah } from '@/shared/utils/format-currency';
import type { UserCounts } from '@/features/admin-dashboard/api/admin.api';
import type { AdminKosApi } from '@/features/admin-dashboard/types/admin-api.type';
import type { AdminMetric, AdminSummary, PartnerApplication, PartnerStatus, UserBreakdown } from '@/features/admin-dashboard/types/admin-dashboard.type';

const STATUS: Record<string, PartnerStatus> = { terverifikasi: 'terverifikasi', perlu_revisi: 'revisi', ditolak: 'revisi' };

const areaOf = (alamat: string | null) => {
  const parts = (alamat ?? '')
    .split(',')
    .map((p) => p.replace(/\s+\d{5}$/, '').trim())
    .filter((p) => Boolean(p) && !/^\d{5}$/.test(p));
  return parts.length >= 2 ? parts.slice(-2).join(', ') : (parts[0] ?? 'Alamat belum diisi');
};

export function toPartner(k: AdminKosApi): PartnerApplication {
  const fasilitas = Array.isArray(k.fasilitas?.nama_fasilitas) ? k.fasilitas.nama_fasilitas : [];
  return {
    id: k.id,
    name: k.nama_kost?.trim() || 'Kos Tanpa Nama',
    photo: resolveAssetUrl(k.foto_kost) ?? null,
    owner: k.kategori?.nama_kategori ?? 'Tanpa kategori',
    location: areaOf(k.alamat),
    rooms: k.jumlah_kamar ?? 0,
    status: STATUS[(k.status_verifikasi ?? '').toLowerCase()] ?? 'menunggu',
    note: k.catatan_admin,
    documents: [
      { label: 'Foto Kos', ok: Boolean(k.foto_kost) },
      { label: 'Alamat Lengkap', ok: Boolean(k.alamat?.trim()) },
      { label: 'Deskripsi', ok: Boolean(k.deskripsi?.trim()) },
      { label: fasilitas.length ? `${fasilitas.length} Fasilitas` : 'Fasilitas Kosong', ok: fasilitas.length > 0 },
    ],
  };
}

export function partnerCounts(list: PartnerApplication[]): Record<'semua' | PartnerStatus, number> {
  return {
    semua: list.length,
    menunggu: list.filter((p) => p.status === 'menunggu').length,
    revisi: list.filter((p) => p.status === 'revisi').length,
    terverifikasi: list.filter((p) => p.status === 'terverifikasi').length,
  };
}

const n = new Intl.NumberFormat('id-ID');

function transactionMetric(summary: AdminSummary | null, summaryError = false): AdminMetric {
  const t = summary?.tx;
  return {
    id: 'transaksi',
    title: 'Transaksi Lunas',
    value: t ? formatRupiah(t.paidAmount) : summaryError ? '-' : '…',
    icon: 'material-symbols:payments-outline',
    iconClass: 'bg-surface-high text-brand',
    glowClass: 'bg-surface-high',
    pill: {
      label: t ? `${n.format(t.pendingCount)} menunggu bayar` : summaryError ? 'Gagal Memuat' : 'Memuat',
      tone: summaryError ? 'danger' : 'highlight',
      dot: !summaryError,
    },
    description: t
      ? `${n.format(t.paidCount)} transaksi lunas • rata-rata ${formatRupiah(t.avgAmount)}`
      : summaryError
        ? 'Gagal memuat ringkasan transaksi'
        : 'Memuat data transaksi…',
  };
}

export function buildMetrics(partners: PartnerApplication[] | null, users: UserCounts | null, summary: AdminSummary | null, summaryError = false): AdminMetric[] {
  const counts = partners ? partnerCounts(partners) : null;
  const dash = '…';
  return [
    {
      id: 'kemitraan',
      title: 'Kos Menunggu Verifikasi',
      value: counts ? `${counts.menunggu} Pengajuan` : dash,
      icon: 'material-symbols:domain',
      iconClass: 'bg-aqua text-brand',
      glowClass: 'bg-aqua/30',
      pill: counts?.menunggu ? { label: 'Perlu Review', tone: 'danger', icon: 'material-symbols:priority-high' } : { label: 'Antrean Kosong', tone: 'successSoft' },
      description: counts ? `${counts.revisi} kos ditolak / perlu revisi` : 'Memuat data kos…',
    },
    {
      id: 'pengguna',
      title: 'Total Pengguna Terdaftar',
      value: users ? `${n.format(users.total)} Akun` : dash,
      icon: 'material-symbols:groups-outline',
      iconClass: 'bg-mint text-brand-green',
      glowClass: 'bg-mint/60',
      pill: { label: 'Semua Role', tone: 'successSoft', icon: 'material-symbols:person-outline' },
      description: users ? `${n.format(users.penghuni)} Penghuni • ${n.format(users.owner)} Pemilik Kos` : 'Memuat data pengguna…',
    },
    {
      id: 'kos',
      title: 'Kos Terverifikasi',
      value: counts ? `${counts.terverifikasi} Kos` : dash,
      icon: 'material-symbols:verified-outline',
      iconClass: 'bg-aqua-soft text-sage',
      glowClass: 'bg-mint-bright/40',
      pill: { label: counts ? `Dari ${counts.semua} kos terdaftar` : 'Katalog', tone: 'info', icon: 'material-symbols:apartment' },
      description: 'Tampil di katalog publik HuniYuk',
    },
    transactionMetric(summary, summaryError),
  ];
}

export function buildUserBreakdown(users: UserCounts | null): UserBreakdown[] {
  const v = (x: number | undefined) => (users ? n.format(x ?? 0) : '…');
  return [
    { label: 'Penghuni Kos', value: v(users?.penghuni), note: 'Akun penyewa', tone: 'green' },
    { label: 'Pemilik Kos Terdaftar', value: v(users?.owner), note: 'Mitra pemilik kos', tone: 'brand' },
    { label: 'Admin Platform', value: v(users?.admin), note: 'Pengelola platform', tone: 'danger' },
  ];
}
