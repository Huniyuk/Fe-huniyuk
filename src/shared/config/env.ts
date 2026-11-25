const apiBaseUrl = (import.meta.env.VITE_API_BASE_URL ?? '').replace(/\/+$/, '');

if (!apiBaseUrl) {
  console.warn('[env] VITE_API_BASE_URL belum diatur. Salin .env.example menjadi .env lalu restart dev server.');
}

const assetOrigin = import.meta.env.VITE_ASSET_ORIGIN?.trim();

export const env = {
  apiBaseUrl,
  assetOrigin: assetOrigin ? assetOrigin.replace(/\/+$/, '') : null,
} as const;
