import { useRef, useState } from 'react';
import { toast } from 'sonner';
import { getErrorMessage } from '@/shared/utils/error-handler';
import { useAuthStore } from '@/shared/stores/auth.store';
import { useChangePassword, useUpdateProfile } from '@/features/account/hooks/useAccountMutations';
import { applyServerErrors, isOtpRequired, toProfilePayload, type FieldErrorSetter } from '@/features/account/utils/profile-errors';
import type { AdminProfileValues, OwnerProfileValues, TenantProfileValues } from '@/features/account/schemas/profile.schema';

export type AnyProfileValues = TenantProfileValues | OwnerProfileValues | AdminProfileValues;

const hasPasswordChange = (v: AnyProfileValues): v is AdminProfileValues => 'newPassword' in v && Boolean(v.newPassword);

export function useProfileSave(avatar: File | null) {
  const update = useUpdateProfile();
  const changePassword = useChangePassword();
  const [saved, setSaved] = useState(false);
  const [otpOpen, setOtpOpen] = useState(false);
  const pending = useRef<(() => Promise<void>) | null>(null);
  const justVerified = useRef(false);

  const updateProfile = async (values: AnyProfileValues) => {
    const payload = toProfilePayload(values);
    await update.mutateAsync({ payload, avatar });
    const user = useAuthStore.getState().user;
    if (user) {
      useAuthStore.getState().setUser({
        ...user,
        name: payload.name,
        email: payload.email,
        phone: payload.phone ?? null,
        ...('bankName' in values && { bankName: payload.bank_name ?? null, accountNumber: payload.account_number ?? null }),
        ...('businessName' in values && { businessName: payload.business_name ?? null, accountHolder: payload.account_holder ?? null }),
      });
    }
  };

  const updatePassword = async (values: AdminProfileValues, setFieldError: FieldErrorSetter): Promise<void> => {
    try {
      await changePassword.mutateAsync({
        current_password: values.currentPassword,
        password: values.newPassword,
        password_confirmation: values.newPassword,
      });
      setSaved(true);
    } catch (error) {
      if (isOtpRequired(error) && !justVerified.current) {
        pending.current = () => updatePassword(values, setFieldError);
        setOtpOpen(true);
      } else if (isOtpRequired(error)) {
        toast.error(`Server menolak ganti kata sandi: ${getErrorMessage(error)}`);
      } else {
        applyServerErrors(error, setFieldError, Object.keys(values));
      }
    } finally {
      justVerified.current = false;
    }
  };

  const save = async (values: AnyProfileValues, setFieldError: FieldErrorSetter): Promise<void> => {
    try {
      await updateProfile(values);
    } catch (error) {
      if (isOtpRequired(error)) {
        toast.error('Server masih meminta verifikasi OTP untuk menyimpan profil. Lepas middleware otp.verified dari route profile di backend.');
      } else {
        applyServerErrors(error, setFieldError, Object.keys(values));
      }
      return;
    }
    if (!hasPasswordChange(values)) {
      setSaved(true);
      return;
    }
    pending.current = () => updatePassword(values, setFieldError);
    setOtpOpen(true);
  };

  const onOtpVerified = () => {
    justVerified.current = true;
    setOtpOpen(false);
    const retry = pending.current;
    pending.current = null;
    void retry?.();
  };

  const cancelOtp = () => {
    pending.current = null;
    setOtpOpen(false);
    toast.info('Profil tersimpan, tetapi kata sandi belum diganti karena verifikasi OTP dibatalkan.');
  };

  return {
    save,
    saving: update.isPending || changePassword.isPending,
    saved,
    closeSaved: () => setSaved(false),
    otpOpen,
    onOtpVerified,
    cancelOtp,
  };
}
