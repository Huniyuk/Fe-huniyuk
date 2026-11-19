import type { ROLES } from '@/shared/types/role.type';
import type { SessionUser } from '@/shared/stores/auth.store';

/** POST /api/auth/login */
export interface LoginPayload {
  email: string;
  password: string;
}

/** Role yang boleh dipilih saat daftar (admin tidak bisa daftar sendiri). */
export type RegisterRole = typeof ROLES.USER | typeof ROLES.OWNER;

/** POST /api/auth/register */
export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  password_confirmation: string;
  role: RegisterRole;
}

/** POST /api/auth/verify-reset-otp — otp tepat 6 digit angka. */
export interface ResetOtpPayload {
  email: string;
  otp: string;
}

/** POST /api/auth/reset-password — password min 8 + konfirmasi (aturan `confirmed`). */
export interface ResetPasswordPayload extends ResetOtpPayload {
  password: string;
  password_confirmation: string;
}

/** Respons umum endpoint aksi (pesan sukses dari backend). */
export interface MessageResponse {
  message?: string;
}

/** Role mentah dari backend: string, objek, atau elemen array (mis. Spatie Permission). */
export type RawRole = string | { name?: string; slug?: string };

/** User mentah dari backend Laravel. */
export interface RawAuthUser {
  id: number | string;
  name: string;
  email: string;
  role?: RawRole | null;
  roles?: RawRole[];
  avatar_url?: string | null;
  avatar?: string | null;
  /** Field profil lain (nama pastinya belum dikonfirmasi backend — dibaca lewat beberapa alias). */
  [key: string]: unknown;
}

/**
 * Respons sukses login/register. Bentuk pastinya belum terverifikasi,
 * jadi didukung pola umum Laravel: { token, user } | { access_token, user } | { data: { token, user } }.
 */
export interface AuthResponse {
  message?: string;
  token?: string;
  access_token?: string;
  user?: RawAuthUser;
  data?: { token?: string; access_token?: string; user?: RawAuthUser };
}

/** Hasil login/register setelah dinormalisasi. */
export interface AuthResult {
  token: string | null;
  user: SessionUser | null;
}
