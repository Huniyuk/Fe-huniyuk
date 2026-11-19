import axios from 'axios';
import { toast } from 'sonner';
import type { FieldValues, Path, UseFormSetError } from 'react-hook-form';
import type { ApiErrorResponse } from '@/shared/types/api-response.type';

/** Status HTTP dari error (0 = server tidak bisa dihubungi / bukan error HTTP). */
export function getErrorStatus(error: unknown): number {
  return axios.isAxiosError(error) ? (error.response?.status ?? 0) : 0;
}

/** Pesan yang aman ditampilkan ke user. */
export function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError<ApiErrorResponse>(error)) {
    if (!error.response) {
      return 'Tidak dapat terhubung ke server. Pastikan backend menyala dan VITE_API_BASE_URL di .env benar.';
    }
    const status = error.response.status;
    // Throttle Laravel membalas "Too Many Attempts." (bahasa Inggris).
    if (status === 429) return 'Terlalu banyak percobaan. Tunggu sekitar 1 menit lalu coba lagi.';
    if (error.response.data?.message) return error.response.data.message;
    if (status === 403) return 'Anda tidak memiliki akses untuk tindakan ini.';
    if (status === 404) return 'Data tidak ditemukan.';
    if (status >= 500) return 'Terjadi kesalahan di server. Coba lagi nanti.';
    return `Permintaan gagal (${status}).`;
  }
  if (error instanceof Error) return error.message;
  return 'Terjadi kesalahan. Coba lagi.';
}

/** Error validasi Laravel (422) dalam bentuk { field: ['pesan'] }. */
export function getValidationErrors(error: unknown): Record<string, string[]> | null {
  if (axios.isAxiosError<ApiErrorResponse>(error) && error.response?.status === 422) {
    return error.response.data?.errors ?? {};
  }
  return null;
}

/** SOP 7B: 400/403/404/409/500 → toast. 401 ditangani interceptor Axios. */
export function notifyApiError(error: unknown): void {
  if (getErrorStatus(error) === 401) return;
  toast.error(getErrorMessage(error));
}

/**
 * SOP 7B: 422 → petakan ke field React Hook Form via setError.
 * Error 422 tanpa field yang cocok, dan error lain, ditampilkan sebagai toast.
 */
export function handleFormError<T extends FieldValues>(
  error: unknown,
  setError: UseFormSetError<T>,
  fields: readonly Path<T>[],
): void {
  const validation = getValidationErrors(error);
  if (validation) {
    let mapped = false;
    for (const field of fields) {
      const message = validation[field]?.[0];
      if (message) {
        setError(field, { type: 'server', message });
        mapped = true;
      }
    }
    if (mapped) return;
  }
  notifyApiError(error);
}
