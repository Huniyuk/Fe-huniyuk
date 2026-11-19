// SOP 7A: semua akses import.meta.env.VITE_* terpusat di file ini.

const apiBaseUrl = (import.meta.env.VITE_API_BASE_URL ?? '').replace(/\/+$/, '');

if (!apiBaseUrl) {
  console.warn('[env] VITE_API_BASE_URL belum diatur. Salin .env.example menjadi .env lalu restart dev server.');
}

export const env = {
  apiBaseUrl,
} as const;
