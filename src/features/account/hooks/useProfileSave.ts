import { useState } from 'react';
import { toast } from 'sonner';
import { useAuthStore } from '@/shared/stores/auth.store';
import { useUpdateProfile } from '@/features/account/hooks/useAccountMutations';
import { applyServerErrors, isOtpRequired, toProfilePayload, type FieldErrorSetter } from '@/features/account/utils/profile-errors';
import type { AdminProfileValues, OwnerProfileValues, TenantProfileValues } from '@/features/account/schemas/profile.schema';

export type AnyProfileValues = TenantProfileValues | OwnerProfileValues | AdminProfileValues;

export function useProfileSave(avatar: File | null) {
  const update = useUpdateProfile();
  const [saved, setSaved] = useState(false);

  const save = async (values: AnyProfileValues, setFieldError: FieldErrorSetter): Promise<void> => {
    const payload = toProfilePayload(values);
    try {
      await update.mutateAsync({ payload, avatar });
    } catch (error) {
      if (isOtpRequired(error)) {
        toast.error('Server masih meminta verifikasi OTP untuk menyimpan profil. Lepas middleware otp.verified dari route profile di backend.');
      } else {
        applyServerErrors(error, setFieldError, Object.keys(values));
      }
      return;
    }
    const user = useAuthStore.getState().user;
        if (user) {
      useAuthStore.getState().setUser({
        ...user,
        name: payload.name,
        email: payload.email,
        phone: payload.phone_number ?? null,
        ...('bankName' in values && { bankName: payload.bank_name ?? null, accountNumber: payload.account_number ?? null }),
        ...('businessName' in values && { businessName: payload.business_name ?? null, accountHolder: payload.account_holder ?? null }),
      });
    }
    setSaved(true);
  };

  return {
    save,
    saving: update.isPending,
    saved,
    closeSaved: () => setSaved(false),
  };
}
