import { useMutation, useQueryClient } from '@tanstack/react-query';
import { authKeys } from '@/features/auth';
import { accountApi } from '@/features/account/api/account.api';
import type { ChangePasswordPayload, ProfilePayload } from '@/features/account/types/account.type';

export function useSendSecurityOtp() {
  return useMutation({ mutationFn: () => accountApi.sendSecurityOtp() });
}

export function useVerifySecurityOtp() {
  return useMutation({ mutationFn: (otp: string) => accountApi.verifySecurityOtp(otp) });
}

/** Setelah profil tersimpan, GET /auth/me di-refresh agar header & store ikut berubah. */
export function useUpdateProfile() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ payload, avatar }: { payload: ProfilePayload; avatar: File | null }) => accountApi.updateProfile(payload, avatar),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: authKeys.me() }),
  });
}

export function useChangePassword() {
  return useMutation({ mutationFn: (payload: ChangePasswordPayload) => accountApi.changePassword(payload) });
}
