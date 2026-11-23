export const PATHS = {
  home: '/',
  login: '/masuk',
  register: '/daftar',
  verifyEmail: '/daftar/verifikasi',
  forgotPassword: '/lupa-sandi',
  tenant: '/penyewa',
  tenantReportNew: '/penyewa/laporan/baru',
  tenantBills: '/penyewa/tagihan',
  tenantPaymentHistory: '/penyewa/tagihan/riwayat',
  owner: '/pemilik',
  admin: '/admin',
  about: '/tentang',
  contact: '/kontak',
  faq: '/faq',
  kosDetail: '/kos/:kosId',
  notifications: '/notifikasi',
  profile: '/profil',
  changePassword: '/profil/ubah-sandi',
} as const;

export const kosDetailPath = (kosId: string) => PATHS.kosDetail.replace(':kosId', encodeURIComponent(kosId));
