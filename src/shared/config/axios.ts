import axios from 'axios';
import { env } from '@/shared/config/env';
import { useAuthStore } from '@/shared/stores/auth.store';

/** Instance Axios ke backend Laravel. Dipakai hanya dari file *.api.ts (SOP 5). */
export const http = axios.create({
  baseURL: env.apiBaseUrl,
  timeout: 20_000,
  headers: {
    // Wajib agar Laravel membalas JSON (bukan redirect/HTML) saat error.
    Accept: 'application/json',
  },
});

http.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  if (token) config.headers.set('Authorization', `Bearer ${token}`);
  return config;
});

// SOP 7B: 401 → hapus sesi. Route guard otomatis mengarahkan ke halaman masuk.
http.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      useAuthStore.getState().clear();
    }
    return Promise.reject(error);
  },
);
