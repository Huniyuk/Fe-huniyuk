export interface MessageResponse {
  message?: string;
}

/**
 * Body PUT /auth/profile. Nama field profil belum dikonfirmasi backend (butuh token untuk dicek):
 * dikirim snake_case; field yang tidak dikenal backend akan diabaikan Laravel.
 */
export interface ProfilePayload {
  name: string;
  email: string;
  phone?: string;
  business_name?: string;
  bank_name?: string;
  account_number?: string;
  account_holder?: string;
}

/** Body PUT /auth/change-password (konvensi Laravel: current_password + password confirmed). */
export interface ChangePasswordPayload {
  current_password: string;
  password: string;
  password_confirmation: string;
}
