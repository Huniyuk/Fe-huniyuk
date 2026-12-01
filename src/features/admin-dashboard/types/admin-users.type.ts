export type UserRoleKey = 'semua' | 'penyewa' | 'pemilik' | 'calon_pemilik' | 'admin';

export interface AdminUserRowData {
  id: string;
  displayId: string;
  name: string;
  initials: string;
  avatar: string | null;
  avatarTone: 'brand' | 'sky' | 'amber' | 'violet';
  roleKey: Exclude<UserRoleKey, 'semua'>;
  roleLabel: string;
  verified: boolean;
  pendingReview?: boolean;
  phone: string;
  email: string;
  relatedPrimary: string;
  relatedSecondary: string;
  joinedDate: string;
  activityText: string;
  activityTone?: 'default' | 'brand' | 'amber';
  createdAtRaw: string | null;
  searchText: string;
}

export interface AdminUserFilters {
  tab: UserRoleKey;
  roleSelect: UserRoleKey;
  timeRange: 'all' | 'today' | '7d' | '30d';
  joinedDate: string;
  query: string;
}