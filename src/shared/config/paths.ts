/** Semua path rute aplikasi (dipakai routes, guard, dan link antar fitur). */
export const PATHS = {
  home: '/',
  login: '/masuk',
  register: '/daftar',
  verifyEmail: '/daftar/verifikasi',
  forgotPassword: '/lupa-sandi',
  tenant: '/penyewa',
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

/** /kos/:kosId → /kos/griya-asri-harmoni */
export const kosDetailPath = (kosId: string) => PATHS.kosDetail.replace(':kosId', encodeURIComponent(kosId));
