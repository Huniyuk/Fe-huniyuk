import { useMutation } from '@tanstack/react-query';
import { authApi } from '@/features/auth/api/auth.api';
import type { ResetOtpPayload, ResetPasswordPayload } from '@/features/auth/types/auth.type';

export function useForgotPassword() {
  return useMutation({ mutationFn: (email: string) => authApi.forgotPassword(email) });
}

export function useVerifyResetOtp() {
  return useMutation({ mutationFn: (payload: ResetOtpPayload) => authApi.verifyResetOtp(payload) });
}

export function useResetPassword() {
  return useMutation({ mutationFn: (payload: ResetPasswordPayload) => authApi.resetPassword(payload) });
}
