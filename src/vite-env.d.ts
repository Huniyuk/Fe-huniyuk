/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** URL API backend Laravel, termasuk prefix /api. */
  readonly VITE_API_BASE_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
