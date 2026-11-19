import axios from 'axios';

const DEFAULT_SECONDS = 60;

// Disimpan di level modul (bukan state komponen) supaya membuka-tutup modal OTP
// tidak meminta kode baru setiap kali — backend membatasi POST /auth/otp/send (429).
let cooldownUntil = 0;

export const otpCooldown = {
  remaining(): number {
    return Math.max(0, Math.ceil((cooldownUntil - Date.now()) / 1000));
  },
  start(seconds = DEFAULT_SECONDS): number {
    cooldownUntil = Date.now() + seconds * 1000;
    return seconds;
  },
};

export const isTooManyRequests = (error: unknown) => axios.isAxiosError(error) && error.response?.status === 429;

/** Detik tunggu dari header Retry-After (bila diekspos CORS), default 60. */
export function retryAfterSeconds(error: unknown): number {
  if (!axios.isAxiosError(error)) return DEFAULT_SECONDS;
  const raw: unknown = error.response?.headers['retry-after'];
  const n = Number(raw);
  return Number.isFinite(n) && n > 0 ? Math.ceil(n) : DEFAULT_SECONDS;
}
