export interface MessageResponse {
  message?: string;
}

export interface ProfilePayload {
  name: string;
  email: string;
  phone_number?: string;
  business_name?: string;
  bank_name?: string;
  account_number?: string;
  account_holder?: string;
}

export interface ChangePasswordPayload {
  current_password: string;
  password: string;
  password_confirmation: string;
}
