import type { FieldErrorSetter } from '@/features/account/utils/profile-errors';

/** Nilai awal form = data user dari server (GET /auth/me), string kosong bila belum ada. */
export interface ProfileInitial {
  name: string;
  email: string;
  phone: string;
  businessName: string;
  bankName: string;
  accountNumber: string;
  accountHolder: string;
}

export interface ProfileFormProps<T> {
  initial: ProfileInitial;
  /** `setFieldError` dipakai untuk memetakan error 422 dari server ke field form. */
  onSubmit: (values: T, setFieldError: FieldErrorSetter) => Promise<void>;
  onCancel: () => void;
  /** Sedang menyimpan ke server (termasuk setelah OTP). */
  saving?: boolean;
}
