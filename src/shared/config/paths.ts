export const PATHS = {
  home: '/',
  login: '/masuk',
  register: '/daftar',
  verifyEmail: '/daftar/verifikasi',
  googleCallback: '/auth/google/callback',
  forgotPassword: '/lupa-sandi',
  tenant: '/penyewa',
  tenantBilling: '/penyewa/tagihan',
  tenantBillingHistory: '/penyewa/tagihan/riwayat',
  tenantComplaints: '/penyewa/laporan',
  tenantComplaintCreate: '/penyewa/laporan/buat',
  owner: '/pemilik',
  ownerReports: '/pemilik/laporan',
  ownerRooms: '/pemilik/kamar',
  ownerRoomDetail: '/pemilik/kamar/:roomId',
  ownerPropertyCreate: '/pemilik/properti/daftar',
  ownerCheckin: '/pemilik/check-in',
  ownerReservations: '/pemilik/reservasi',
  admin: '/admin',
  adminKos: '/admin/kos',
  adminKosDetail: '/admin/kos/:kosId',
  adminUsers: '/admin/users',
  adminTransactions: '/admin/transaksi',
  about: '/tentang',
  contact: '/kontak',
  faq: '/faq',
  kosDetail: '/kos/:kosId',
  notifications: '/notifikasi',
  profile: '/profil',
  changePassword: '/profil/ubah-sandi',
} as const;

export const roomDetailPath = (roomId: string) => PATHS.ownerRoomDetail.replace(':roomId', encodeURIComponent(roomId));

export const kosDetailPath = (kosId: string) => PATHS.kosDetail.replace(':kosId', encodeURIComponent(kosId));

export const adminKosDetailPath = (kosId: string) => PATHS.adminKosDetail.replace(':kosId', encodeURIComponent(kosId));