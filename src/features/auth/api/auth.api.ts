import { http } from '@/shared/config/axios';
import { isRole } from '@/shared/types/role.type';
import type { SessionUser } from '@/shared/stores/auth.store';
import type {
  AuthResponse,
  AuthResult,
  LoginPayload,
  RawAuthUser,
  RawRole,
  RegisterPayload,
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
    avatarUrl: raw.avatar_url ?? raw.avatar ?? null,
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
};
