import type { ROLES } from '@/shared/types/role.type';
import type { SessionUser } from '@/shared/stores/auth.store';

export interface LoginPayload {
  email: string;
  password: string;
}

export type RegisterRole = typeof ROLES.USER | typeof ROLES.OWNER;

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  password_confirmation: string;
  role: RegisterRole;
}

export interface ResetOtpPayload {
  email: string;
  otp: string;
}

export interface ResetPasswordPayload extends ResetOtpPayload {
  password: string;
  password_confirmation: string;
}

export interface MessageResponse {
  message?: string;
}

export type RawRole = string | { name?: string; slug?: string };

export interface RawAuthUser {
  id: number | string;
  name: string;
  email: string;
  role?: RawRole | null;
  roles?: RawRole[];
  avatar_url?: string | null;
  created_at?: string | null;
  avatar?: string | null;
  [key: string]: unknown;
}

export interface AuthResponse {
  message?: string;
  token?: string;
  access_token?: string;
  user?: RawAuthUser;
  data?: { token?: string; access_token?: string; user?: RawAuthUser };
}

export interface AuthResult {
  token: string | null;
  user: SessionUser | null;
}
