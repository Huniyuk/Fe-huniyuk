import type { AdminDashboardSummaryApi } from '@/features/admin-dashboard/types/admin-api.type';
import type { AdminSummary } from '@/features/admin-dashboard/types/admin-dashboard.type';

const num = (...v: (number | string | null | undefined)[]) => {
  for (const x of v) {
    if (x === null || x === undefined || x === '') continue;
    const n = Number(x);
    if (Number.isFinite(n)) return n;
  }
  return 0;
};

export function toAdminSummary(raw: AdminDashboardSummaryApi | null | undefined): AdminSummary {
  const t = raw?.ringkasan_transaksi;
  const v = raw?.volume_transaksi;
  const p = raw?.ringkasan_properti as (AdminDashboardSummaryApi['ringkasan_properti'] & { menunggu_verifikasi?: number; pending?: number }) | undefined;
  const b = raw?.permintaan_kemitraan?.status_breakdown;
  const paidCount = num(t?.total_transaksi_lunas, v?.total_transaksi_aman);
  const paidAmount = num(t?.total_nominal_lunas, v?.total_volume);
  return {
    tx: {
      paidCount,
      paidAmount,
      avgAmount: num(t?.rata_rata_transaksi, paidCount ? paidAmount / paidCount : 0),
      pendingCount: num(t?.menunggu_pembayaran),
    },
    kos: {
      total: num(p?.total_kost, raw?.permintaan_kemitraan?.total_kost),
      pending: num(p?.menunggu_kurasi, p?.menunggu_verifikasi, p?.pending, b?.pending),
      verified: num(p?.terverifikasi, b?.terverifikasi),
      rejected: num(p?.ditolak, b?.ditolak),
      revision: num(p?.perlu_revisi, b?.revisi),
      rooms: p?.total_kamar != null ? num(p.total_kamar) : null,
      roomsAvailable: p?.kamar_tersedia != null ? num(p.kamar_tersedia) : null,
    },
  };
}
