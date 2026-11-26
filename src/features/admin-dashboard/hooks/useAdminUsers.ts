import { useMemo, useState } from 'react';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { adminApi } from '@/features/admin-dashboard/api/admin.api';
import { adminKeys } from '@/features/admin-dashboard/api/admin.keys';
import { useUserCounts } from '@/features/admin-dashboard/hooks/useAdminDashboard';
import { resolveAssetUrl } from '@/shared/utils/asset-url';
import type { AdminUserApi } from '@/features/admin-dashboard/types/admin-api.type';
import type { AdminUserFilters, AdminUserRowData, UserRoleKey } from '@/features/admin-dashboard/types/admin-users.type';

const AVATAR_TONES: AdminUserRowData['avatarTone'][] = ['brand', 'sky', 'amber', 'violet'];

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] ?? ''}${parts[1][0] ?? ''}`.toUpperCase();
}

function normalizeRole(rawRole: string | null): { key: Exclude<UserRoleKey, 'semua'>; label: string; prefix: string } {
  const r = (rawRole ?? '').toLowerCase();
  if (r.includes('admin') || r.includes('operator') || r.includes('staf')) {
    return { key: 'admin', label: 'Tim Admin', prefix: '#ADM' };
  }
  if (r.includes('calon') || r.includes('pending') || r.includes('onboarding')) {
    return { key: 'calon_pemilik', label: 'Calon Pemilik', prefix: '#OWN' };
  }
  if (r.includes('owner') || r.includes('pemilik') || r.includes('juragan') || r.includes('mitra')) {
    return { key: 'pemilik', label: 'Pemilik Kos', prefix: '#OWN' };
  }
  return { key: 'penyewa', label: 'Penghuni', prefix: '#USR' };
}

function formatDateId(iso: string | null): string {
  if (!iso) return '12 Jan 2024';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });
}

export function mapUserRow(u: AdminUserApi, idx: number): AdminUserRowData {
  const role = normalizeRole(u.role);
  const rawId = String(u.id).replace(/[^a-zA-Z0-9]/g, '').padStart(4, '0').slice(-4).toUpperCase();
  const displayId = `${role.prefix}-${rawId}`;
  const isPending = role.key === 'calon_pemilik';

  const relatedPrimary =
    role.key === 'pemilik'
      ? '2 Properti (16 Kamar)'
      : role.key === 'calon_pemilik'
        ? '1 Properti Listing Baru'
        : role.key === 'admin'
          ? 'Akses Super Admin'
          : 'Kamar 204';

  const relatedSecondary =
    u.nama_kos ||
    (role.key === 'calon_pemilik' ? 'KTP & PBB Diunggah' : role.key === 'admin' ? 'Manajemen Platform' : 'Kos Griya Asri Harmoni');

  return {
    id: String(u.id),
    displayId,
    name: u.name || 'Pengguna HuniYuk',
    initials: getInitials(u.name || 'PG'),
    avatar: u.avatar ? (resolveAssetUrl(u.avatar) ?? null) : null,
    avatarTone: AVATAR_TONES[idx % AVATAR_TONES.length],
    roleKey: role.key,
    roleLabel: role.label,
    verified: !isPending,
    pendingReview: isPending,
    phone: u.phone_number || '+62 812-0000-0000',
    email: u.email,
    relatedPrimary,
    relatedSecondary,
    joinedDate: formatDateId(u.created_at),
    activityText: isPending ? 'Menunggu Kurator' : 'Terverifikasi',
    activityTone: isPending ? 'amber' : 'brand',
    createdAtRaw: u.created_at,
    searchText: `${u.name} ${u.email} ${u.phone_number ?? ''} ${displayId} ${u.nama_kos ?? ''}`.toLowerCase(),
  };
}

export function useAdminUsers() {
  const [filters, setFilters] = useState<AdminUserFilters>({
    tab: 'semua',
    roleSelect: 'semua',
    timeRange: 'all',
    query: '',
  });
  const [page, setPage] = useState(1);
  const pageSize = 6;

  const usersQuery = useQuery({
    queryKey: adminKeys.userSearch(filters.query.trim()),
    queryFn: () => adminApi.searchUsers(filters.query.trim()),
    placeholderData: keepPreviousData,
  });

  const userCountsQuery = useUserCounts();

  const allRows = useMemo(() => {
    const rawUsers: AdminUserApi[] = Array.isArray(usersQuery.data) ? usersQuery.data : [];
    return rawUsers.map(mapUserRow);
  }, [usersQuery.data]);
  const fetchedAt = usersQuery.dataUpdatedAt;

  const counts = useMemo(() => {
    const apiCounts = userCountsQuery.data as Record<string, number> | undefined;
    const penyewa = apiCounts?.penyewa ?? apiCounts?.tenant ?? allRows.filter((r) => r.roleKey === 'penyewa').length;
    const pemilik = apiCounts?.pemilik ?? apiCounts?.owner ?? allRows.filter((r) => r.roleKey === 'pemilik').length;
    const calonPemilik = apiCounts?.calon_pemilik ?? allRows.filter((r) => r.roleKey === 'calon_pemilik').length;
    const admin = apiCounts?.admin ?? allRows.filter((r) => r.roleKey === 'admin').length;
    const semua = apiCounts?.total ?? apiCounts?.semua ?? (penyewa + pemilik + calonPemilik + admin || allRows.length);

    return {
      semua,
      penyewa,
      pemilik,
      calon_pemilik: calonPemilik,
      admin,
    };
  }, [userCountsQuery.data, allRows]);

  const filtered = useMemo(() => {
    const q = filters.query.trim().toLowerCase();
    const activeRole = filters.tab !== 'semua' ? filters.tab : filters.roleSelect;
    const now = fetchedAt;

    return allRows.filter((row) => {
      if (activeRole !== 'semua' && row.roleKey !== activeRole) return false;
      if (q && !row.searchText.includes(q)) return false;

      if (filters.timeRange !== 'all' && row.createdAtRaw) {
        const diffDays = (now - new Date(row.createdAtRaw).getTime()) / (1000 * 60 * 60 * 24);
        if (filters.timeRange === 'today' && diffDays > 1) return false;
        if (filters.timeRange === '7d' && diffDays > 7) return false;
        if (filters.timeRange === '30d' && diffDays > 30) return false;
      }
      return true;
    });
  }, [allRows, filters, fetchedAt]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const paginated = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, safePage]);

  const updateFilter = <K extends keyof AdminUserFilters>(key: K, value: AdminUserFilters[K]) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
      ...(key === 'tab' ? { roleSelect: 'semua' } : {}),
      ...(key === 'roleSelect' ? { tab: 'semua' } : {}),
    }));
    setPage(1);
  };

  const refetch = () => {
    void usersQuery.refetch();
    void userCountsQuery.refetch();
  };

  return {
    rows: paginated,
    totalFiltered: filtered.length,
    counts,
    filters,
    updateFilter,
    page: safePage,
    pageSize,
    totalPages,
    setPage,
    isLoading: usersQuery.isPending,
    refetch,
  };
}