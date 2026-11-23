import type { FieldErrorSetter } from '@/features/account/utils/profile-errors';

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
  onSubmit: (values: T, setFieldError: FieldErrorSetter) => Promise<void>;
  onCancel: () => void;
  saving?: boolean;
}
