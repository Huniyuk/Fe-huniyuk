/** Nilai role sesuai backend Laravel. */
export const ROLES = {
  ADMIN: 'admin',
  OWNER: 'owner_kos',
  USER: 'penghuni_kos',
} as const;

export type Role = (typeof ROLES)[keyof typeof ROLES];

export const isRole = (value: unknown): value is Role =>
  typeof value === 'string' && (Object.values(ROLES) as string[]).includes(value);
