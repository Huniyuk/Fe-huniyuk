import { useMutation } from '@tanstack/react-query';
import { authApi } from '@/features/auth/api/auth.api';
import type { ResetOtpPayload, ResetPasswordPayload } from '@/features/auth/types/auth.type';

/** Langkah 1: minta OTP reset ke email. */
export function useForgotPassword() {
  return useMutation({ mutationFn: (email: string) => authApi.forgotPassword(email) });
}

/** Langkah 2: cek OTP sebelum form sandi baru ditampilkan. */
export function useVerifyResetOtp() {
  return useMutation({ mutationFn: (payload: ResetOtpPayload) => authApi.verifyResetOtp(payload) });
}

/** Langkah 3: simpan sandi baru (email + OTP dikirim ulang sebagai bukti). */
export function useResetPassword() {
  return useMutation({ mutationFn: (payload: ResetPasswordPayload) => authApi.resetPassword(payload) });
}
