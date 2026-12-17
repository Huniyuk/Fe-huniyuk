import { toast } from 'sonner';
import { getErrorStatus, getValidationErrors, notifyApiError } from '@/shared/utils/error-handler';
import type { ProfilePayload } from '@/features/account/types/account.type';

export type FieldErrorSetter = (field: string, message: string) => void;

export const isOtpRequired = (error: unknown) => [403, 423, 428].includes(getErrorStatus(error));

const API_TO_FORM: Record<string, string> = {
  name: 'name',
  email: 'email',
  phone: 'phone',
  no_hp: 'phone',
  phone_number: 'phone',
  business_name: 'businessName',
  bank_name: 'bankName',
  account_number: 'accountNumber',
  account_holder: 'accountHolder',
  current_password: 'currentPassword',
  password: 'newPassword',
};

export function applyServerErrors(error: unknown, setFieldError: FieldErrorSetter, formFields: readonly string[]) {
  const validation = getValidationErrors(error);
  if (!validation) {
    notifyApiError(error);
    return;
  }
  for (const [apiField, messages] of Object.entries(validation)) {
    const formField = API_TO_FORM[apiField];
    const message = messages[0];
    if (!message) continue;
    if (formField && formFields.includes(formField)) setFieldError(formField, message);
    else toast.error(message);
  }
}

interface ProfileFormLike {
  name: string;
  email: string;
  phone: string;
  businessName?: string;
  bankName?: string;
  accountNumber?: string;
  accountHolder?: string;
}

const filled = (v: string | undefined) => (v && v.trim() ? v.trim() : undefined);

export function toProfilePayload(v: ProfileFormLike): ProfilePayload {
  return {
    name: v.name.trim(),
    email: v.email.trim(),
    phone_number: filled(v.phone),
    business_name: filled(v.businessName),
    bank_name: filled(v.bankName),
    account_number: filled(v.accountNumber),
    account_holder: filled(v.accountHolder),
  };
}
