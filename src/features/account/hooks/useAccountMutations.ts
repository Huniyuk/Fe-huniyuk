import { useMutation, useQueryClient } from '@tanstack/react-query';
import { authKeys } from '@/features/auth';
import { useAuthStore } from '@/shared/stores/auth.store';
import { accountApi } from '@/features/account/api/account.api';
import type { ChangePasswordPayload, ProfilePayload } from '@/features/account/types/account.type';

export function useSendSecurityOtp() {
  return useMutation({ mutationFn: () => accountApi.sendSecurityOtp() });
}

export function useVerifySecurityOtp() {
  return useMutation({ mutationFn: (otp: string) => accountApi.verifySecurityOtp(otp) });
}

export function useUpdateProfile() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ payload, avatar }: { payload: ProfilePayload; avatar: File | null }) => accountApi.updateProfile(payload, avatar),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: authKeys.me() }),
  });
}

export function useRemoveAvatar() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => accountApi.removeAvatar(),
    onSuccess: () => {
      const user = useAuthStore.getState().user;
      if (user) useAuthStore.getState().setUser({ ...user, avatarUrl: null });
      return queryClient.invalidateQueries({ queryKey: authKeys.me() });
    },
  });
}

export function useChangePassword() {
  return useMutation({ mutationFn: (payload: ChangePasswordPayload) => accountApi.changePassword(payload) });
}
