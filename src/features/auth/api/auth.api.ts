import { http } from '@/shared/config/axios';
import { isRole } from '@/shared/types/role.type';
import { FIELD_ALIASES, pickField, resolveAssetUrl } from '@/features/auth/utils/user-fields';
import type { SessionUser } from '@/shared/stores/auth.store';
import type {
  AuthResponse,
  AuthResult,
  LoginPayload,
  MessageResponse,
  RawAuthUser,
  RawRole,
  RegisterPayload,
  ResetOtpPayload,
  ResetPasswordPayload,
} from '@/features/auth/types/auth.type';

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null;

const isRawUser = (value: unknown): value is RawAuthUser =>
  isRecord(value) && 'email' in value && 'name' in value;

const roleName = (role: RawRole | null | undefined): string | null =>
  typeof role === 'string' ? role : (role?.name ?? role?.slug ?? null);

function toSessionUser(raw: RawAuthUser): SessionUser {
  const role = roleName(raw.role ?? raw.roles?.[0]);
  return {
    id: raw.id,
    name: raw.name,
    email: raw.email,
    role: isRole(role) ? role : null,
    avatarUrl: resolveAssetUrl(pickField(raw, FIELD_ALIASES.avatar)) ?? null,
    phone: pickField(raw, FIELD_ALIASES.phone),
    businessName: pickField(raw, FIELD_ALIASES.businessName),
    bankName: pickField(raw, FIELD_ALIASES.bankName),
    accountNumber: pickField(raw, FIELD_ALIASES.accountNumber),
    accountHolder: pickField(raw, FIELD_ALIASES.accountHolder),
  };
}

function parseAuthResponse(res: AuthResponse): AuthResult {
  const token = res.token ?? res.access_token ?? res.data?.token ?? res.data?.access_token ?? null;
  const rawUser = res.user ?? res.data?.user ?? null;
  return { token, user: rawUser ? toSessionUser(rawUser) : null };
}

/** GET /auth/me bisa membalas user langsung, { user }, { data }, atau { data: { user } }. */
function parseMeResponse(res: unknown): SessionUser {
  const candidates: unknown[] = [res];
  if (isRecord(res)) {
    candidates.push(res.user, res.data);
    if (isRecord(res.data)) candidates.push(res.data.user);
  }
  const raw = candidates.find(isRawUser);
  if (!raw) throw new Error('Format respons GET /auth/me tidak dikenali.');
  return toSessionUser(raw);
}

export const authApi = {
  async login(payload: LoginPayload): Promise<AuthResult> {
    const { data } = await http.post<AuthResponse>('/auth/login', payload);
    return parseAuthResponse(data);
  },

  async register(payload: RegisterPayload): Promise<AuthResult> {
    const { data } = await http.post<AuthResponse>('/auth/register', payload);
    return parseAuthResponse(data);
  },

  async me(): Promise<SessionUser> {
    const { data } = await http.get<unknown>('/auth/me');
    return parseMeResponse(data);
  },

  async logout(): Promise<void> {
    await http.post('/auth/logout');
  },

  // --- Lupa kata sandi (publik). Aturan validasi sudah dicek ke backend (422). ---

  /** Kirim OTP reset ke email. Email harus terdaftar (422 "Alamat email tidak terdaftar."). Throttle 6x/menit. */
  async forgotPassword(email: string): Promise<MessageResponse> {
    const { data } = await http.post<MessageResponse>('/auth/forgot-password', { email }, { timeout: 60_000 });
    return data;
  },

  async verifyResetOtp(payload: ResetOtpPayload): Promise<MessageResponse> {
    const { data } = await http.post<MessageResponse>('/auth/verify-reset-otp', payload);
    return data;
  },

  async resetPassword(payload: ResetPasswordPayload): Promise<MessageResponse> {
    const { data } = await http.post<MessageResponse>('/auth/reset-password', payload);
    return data;
  },
};
