import { useLayoutEffect } from 'react';
import { matchPath } from 'react-router-dom';
import { PATHS } from '@/shared/config/paths';

const TITLES: [string, string][] = [
  [PATHS.home, 'HuniYuk — Temukan Kos Nyaman'],
  [PATHS.login, 'Masuk'],
  [PATHS.register, 'Daftar Akun'],
  [PATHS.verifyEmail, 'Verifikasi Email'],
  [PATHS.forgotPassword, 'Lupa Kata Sandi'],
  [PATHS.googleCallback, 'Masuk dengan Google'],
  [PATHS.about, 'Tentang Kami'],
  [PATHS.contact, 'Kontak'],
  [PATHS.faq, 'Bantuan & FAQ'],
  [PATHS.kosDetail, 'Detail Kos'],
  [PATHS.tenant, 'Dashboard Penyewa'],
  [PATHS.tenantBilling, 'Tagihan & Pembayaran'],
  [PATHS.tenantBillingHistory, 'Riwayat Pembayaran'],
  [PATHS.tenantComplaints, 'Laporan & Keluhan'],
  [PATHS.tenantComplaintCreate, 'Buat Laporan Kerusakan'],
  [PATHS.owner, 'Dashboard Pemilik'],
  [PATHS.ownerReports, 'Laporan Kerusakan'],
  [PATHS.ownerRooms, 'Katalog & Inventaris Kamar'],
  [PATHS.ownerRoomDetail, 'Detail Kamar'],
  [PATHS.ownerPropertyCreate, 'Daftarkan Kos'],
  [PATHS.ownerCheckin, 'Check-in & Check-out'],
  [PATHS.ownerReservations, 'Reservasi'],
  [PATHS.admin, 'Dashboard Admin'],
  [PATHS.adminKos, 'Verifikasi Kos'],
  [PATHS.adminKosDetail, 'Detail Kurasi Kos'],
  [PATHS.adminUsers, 'Kelola Akun'],
  [PATHS.adminTransactions, 'Monitoring Transaksi'],
  [PATHS.notifications, 'Pusat Notifikasi'],
  [PATHS.profile, 'Profil Saya'],
  [PATHS.changePassword, 'Ubah Kata Sandi'],
];

export function useRouteTitle(pathname: string) {
  useLayoutEffect(() => {
    const hit = TITLES.find(([pattern]) => matchPath(pattern, pathname));
    if (!hit) {
      document.title = 'HuniYuk — Manajemen Hunian';
      return;
    }
    document.title = pathname === PATHS.home ? hit[1] : `${hit[1]} | HuniYuk`;
  }, [pathname]);
}
