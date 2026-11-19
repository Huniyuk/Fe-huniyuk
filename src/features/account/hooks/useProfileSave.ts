import { useRef, useState } from 'react';
import { toast } from 'sonner';
import { getErrorMessage } from '@/shared/utils/error-handler';
import { useAuthStore } from '@/shared/stores/auth.store';
import { useChangePassword, useUpdateProfile } from '@/features/account/hooks/useAccountMutations';
import { applyServerErrors, isOtpRequired, toProfilePayload, type FieldErrorSetter } from '@/features/account/utils/profile-errors';
import type { AdminProfileValues, OwnerProfileValues, TenantProfileValues } from '@/features/account/schemas/profile.schema';

export type AnyProfileValues = TenantProfileValues | OwnerProfileValues | AdminProfileValues;

const hasPasswordChange = (v: AnyProfileValues): v is AdminProfileValues => 'newPassword' in v && Boolean(v.newPassword);

/**
 * Simpan profil ke PUT /auth/profile. Backend mewajibkan OTP (middleware `otp.verified`):
 * simpan pertama di halaman ini → modal OTP dulu; bila server menolak karena OTP kedaluwarsa → modal OTP lagi,
 * lalu permintaan yang tertunda diulang otomatis setelah OTP terverifikasi.
 */
export function useProfileSave(avatar: File | null) {
  const update = useUpdateProfile();
  const changePassword = useChangePassword();
  const [saved, setSaved] = useState(false);
  const [otpOpen, setOtpOpen] = useState(false);
  const verified = useRef(false);
  /** true selama percobaan simpan tepat setelah OTP lolos — mencegah loop modal OTP bila server tetap menolak. */
  const justVerified = useRef(false);
  const pending = useRef<(() => Promise<void>) | null>(null);

  const askOtp = (retry: () => Promise<void>) => {
    verified.current = false;
    pending.current = retry;
    setOtpOpen(true);
  };

  const run = async (values: AnyProfileValues, setFieldError: FieldErrorSetter): Promise<void> => {
    try {
      const payload = toProfilePayload(values);
      await update.mutateAsync({ payload, avatar });
      // Simpan langsung ke sesi agar data tidak "balik" saat pindah halaman,
      // walau GET /auth/me belum/tidak mengirim field tsb. Respons /me nanti menimpa bila ada.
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
      if (hasPasswordChange(values)) {
        await changePassword.mutateAsync({
          current_password: values.currentPassword,
          password: values.newPassword,
          password_confirmation: values.newPassword,
        });
      }
      setSaved(true);
    } catch (error) {
      if (isOtpRequired(error) && justVerified.current) {
        // OTP baru saja lolos tapi server tetap menolak → jangan buka modal lagi, tampilkan alasannya.
        toast.error(`Server menolak simpan profil: ${getErrorMessage(error)}`);
      } else if (isOtpRequired(error)) {
        askOtp(() => run(values, setFieldError));
      } else {
        applyServerErrors(error, setFieldError, Object.keys(values));
      }
    } finally {
      justVerified.current = false;
    }
  };

  const save = (values: AnyProfileValues, setFieldError: FieldErrorSetter): Promise<void> => {
    if (!verified.current) {
      askOtp(() => run(values, setFieldError));
      return Promise.resolve();
    }
    return run(values, setFieldError);
  };

  const onOtpVerified = () => {
    verified.current = true;
    justVerified.current = true;
    setOtpOpen(false);
    const retry = pending.current;
    pending.current = null;
    void retry?.();
  };

  const cancelOtp = () => {
    pending.current = null;
    setOtpOpen(false);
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
