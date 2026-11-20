/** Semua path rute aplikasi (dipakai routes, guard, dan link antar fitur). */
export const PATHS = {
  home: '/',
  login: '/masuk',
  register: '/daftar',
  verifyEmail: '/daftar/verifikasi',
  forgotPassword: '/lupa-sandi',
  tenant: '/penyewa',
  tenantComplaints: '/penyewa/laporan',
  owner: '/pemilik',
  admin: '/admin',
  about: '/tentang',
  contact: '/kontak',
  faq: '/faq',
  notifications: '/notifikasi',
  profile: '/profil',
  changePassword: '/profil/ubah-sandi',
} as const;