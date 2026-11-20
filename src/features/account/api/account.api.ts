import { http } from '@/shared/config/axios';
import type { ChangePasswordPayload, MessageResponse, ProfilePayload } from '@/features/account/types/account.type';

/**
 * Endpoint akun (semua butuh token Sanctum).
 * PUT /auth/change-password dilindungi middleware `otp.verified` (edit profil tidak pakai OTP),
 * jadi wajib didahului POST /auth/otp/send → POST /auth/otp/verify.
 */
export const accountApi = {
  async sendSecurityOtp(): Promise<MessageResponse> {
    // Kirim email OTP via SMTP bisa lama di `php artisan serve` → timeout lebih longgar dari default 20 dtk.
    const { data } = await http.post<MessageResponse>('/auth/otp/send', undefined, { timeout: 60_000 });
    return data;
  },

  async verifySecurityOtp(otp: string): Promise<MessageResponse> {
    const { data } = await http.post<MessageResponse>('/auth/otp/verify', { otp });
    return data;
  },

  /** Dengan foto → multipart via POST (PHP tidak membaca multipart pada PUT); tanpa foto → PUT JSON. */
  async updateProfile(payload: ProfilePayload, avatar: File | null): Promise<MessageResponse> {
    if (avatar) {
      const form = new FormData();
      for (const [key, value] of Object.entries(payload)) {
        if (value !== undefined) form.append(key, value);
      }
      form.append('avatar', avatar);
      const { data } = await http.post<MessageResponse>('/auth/profile', form);
      return data;
    }
    const body = Object.fromEntries(Object.entries(payload).filter(([, v]) => v !== undefined));
    const { data } = await http.put<MessageResponse>('/auth/profile', body);
    return data;
  },

  async changePassword(payload: ChangePasswordPayload): Promise<MessageResponse> {
    const { data } = await http.put<MessageResponse>('/auth/change-password', payload);
    return data;
  },
};
