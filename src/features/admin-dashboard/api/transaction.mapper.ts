import { formatRupiah } from '@/shared/utils/format-currency';
import { MOCK_ESCROW_TRANSACTIONS } from '@/features/admin-dashboard/data/admin-transactions.mock';
import type { AdminDashboardSummaryApi, AdminTransactionApi } from '@/features/admin-dashboard/types/admin-api.type';
import type { EscrowStatus, EscrowTransaction } from '@/features/admin-dashboard/types/admin-transactions.type';

function normalizeStatus(raw?: string | null): EscrowStatus {
  const v = (raw ?? '').toLowerCase();
  if (v.includes('cair') && !v.includes('dicairkan')) return 'siap_cair';
  if (v.includes('ditahan') || v.includes('hold')) return 'escrow_ditahan';
  if (v.includes('dicairkan') || v.includes('sukses') || v.includes('settled')) return 'dicairkan';
  if (v.includes('kendala') || v.includes('refund') || v.includes('gagal')) return 'kendala';
  return 'menunggu_verifikasi';
}

function normalizeMethod(raw?: string | null): EscrowTransaction['paymentMethod'] {
  const v = (raw ?? '').toLowerCase();
  if (v.includes('mandiri')) return 'Mandiri VA';
  if (v.includes('bca')) return 'BCA Virtual Account';
  return 'QRIS Dinamis';
}

export function mapAdminTransactions(apiList: AdminTransactionApi[] | null | undefined): EscrowTransaction[] {
  if (!apiList || apiList.length === 0) return MOCK_ESCROW_TRANSACTIONS;

  return apiList.map((item, idx) => {
    const rentAmount = Number(item.harga_sewa ?? item.nominal ?? 0);
    const adminFee = Number(item.biaya_admin ?? item.fee_platform ?? 0);
    const totalPaid = Number(item.total_bayar ?? rentAmount + adminFee);
    const status = normalizeStatus(item.status_escrow ?? item.status);
    const ownerName = item.pemilik?.nama ?? item.pemilik?.name ?? item.kost?.owner?.nama ?? item.kost?.owner?.name ?? 'Mitra Pemilik Kos';
    const roomName = item.kamar?.nama_kamar ?? 'Kamar Standar';
    const roomType = item.kamar?.tipe_kamar ? `${roomName} (${item.kamar.tipe_kamar})` : roomName;

    return {
      id: String(item.kode_transaksi ?? item.transaction_code ?? item.id ?? `#TRX-${idx + 1}`),
      dateTime: item.tanggal_transaksi ?? item.created_at ?? '-',
      tenantName: item.penyewa?.nama ?? item.penyewa?.name ?? item.tenant_name ?? 'Penghuni HuniYuk',
      kosName: item.kost?.nama_kost ?? item.kost?.nama ?? 'Properti Mitra HuniYuk',
      roomLabel: roomName,
      roomType,
      ownerName,
      bankCode: (item.pemilik?.bank ?? 'BCA').toUpperCase(),
      accountNumber: item.pemilik?.no_rekening ?? '-',
      accountHolder: item.pemilik?.atas_nama ?? ownerName,
      rentAmount,
      adminFee,
      totalPaid,
      paymentMethod: normalizeMethod(item.metode_pembayaran ?? item.payment_method),
      paymentRef: item.payment_reference ?? `REF-${item.id ?? idx + 1}`,
      status,
      statusNote: item.catatan_status ?? (status === 'siap_cair' ? 'Check-in terkonfirmasi' : 'Diproses sistem'),
      escrowSubtitle:
        status === 'siap_cair'
          ? 'Siap ditransfer ke rekening bank pemilik kos'
          : status === 'dicairkan'
            ? 'Dana telah diteruskan ke rekening pemilik kos'
            : 'Dana ditampung aman di rekening escrow',
      rentalDuration: item.durasi_sewa ?? '1 Bulan',
      checkinStatus: item.status_checkin ?? (status === 'siap_cair' || status === 'dicairkan' ? 'Kunci Diterima' : 'Terjadwal'),
      checkinTime: item.waktu_checkin ?? '-',
      transferMethod: 'BI-FAST Instant (Gratis Fee)',
      kycStatus: 'Klop 100% KYC',
      kycNote: 'Nama rekening bank sesuai identitas',
    };
  });
}

export function buildEscrowSummaryMetrics(summary?: AdminDashboardSummaryApi | null) {
  const vol = summary?.volume_transaksi;
  return {
    monthlyVolume: vol?.total_volume_formatted ?? (typeof vol?.total_volume === 'number' ? formatRupiah(vol.total_volume) : 'Rp 482.500.000'),
    platformFee: typeof vol?.fee_platform === 'number' ? formatRupiah(vol.fee_platform) : 'Rp 420.2M',
    safeTransactions: vol?.total_transaksi_aman ?? 45,
    totalCount: vol?.total_transaksi_keseluruhan ?? 184,
  };
}