import { useEffect, useMemo, useState } from 'react';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { adminApi } from '@/features/admin-dashboard/api/admin.api';
import { adminKeys } from '@/features/admin-dashboard/api/admin.keys';
import { useUserCounts } from '@/features/admin-dashboard/hooks/useAdminDashboard';
import { resolveAssetUrl } from '@/shared/utils/asset-url';
import type { AdminUserApi } from '@/features/admin-dashboard/types/admin-api.type';
import type { AdminUserFilters, AdminUserRowData, UserRoleKey } from '@/features/admin-dashboard/types/admin-users.type';
import { initialsOf } from '@/shared/utils/initials';

const AVATAR_TONES: AdminUserRowData['avatarTone'][] = ['brand', 'sky', 'amber', 'violet'];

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
  if (!iso) return '-';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });
}

function toLocalDateKey(iso: string): string | null {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function mapUserRow(u: AdminUserApi, idx: number): AdminUserRowData {
  const role = normalizeRole(u.role);
  const rawId = String(u.id).replace(/[^a-zA-Z0-9]/g, '').padStart(4, '0').slice(-4).toUpperCase();
  const displayId = `${role.prefix}-${rawId}`;
  const isPending = role.key === 'calon_pemilik';

  const relatedPrimary =
    role.key === 'admin' ? 'Akses Admin' : role.key === 'penyewa' ? 'Penghuni Kos' : (u.nama_kos?.trim() || 'Belum ada kos');

  const relatedSecondary = role.key === 'admin' ? 'Manajemen Platform' : role.key === 'penyewa' ? 'Riwayat sewa di menu Reservasi' : 'Pemilik Kos';

  return {
    id: String(u.id),
    displayId,
    name: u.name || 'Pengguna HuniYuk',
    initials: initialsOf(u.name || 'Pengguna'),
    avatar: u.avatar ? (resolveAssetUrl(u.avatar) ?? null) : null,
    avatarTone: AVATAR_TONES[idx % AVATAR_TONES.length],
    roleKey: role.key,
    roleLabel: role.label,
    verified: !isPending,
    pendingReview: isPending,
    phone: u.phone_number || '-',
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
    joinedDate: '',
    query: '',
  });
  const [page, setPage] = useState(1);
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const pageSize = 6;

  useEffect(() => {
    const t = setTimeout(() => setDebouncedQuery(filters.query.trim()), 300);
    return () => clearTimeout(t);
  }, [filters.query]);

  const usersQuery = useQuery({
    queryKey: adminKeys.userSearch(debouncedQuery),
    queryFn: () => adminApi.searchUsers(debouncedQuery, 100),
    placeholderData: keepPreviousData,
  });

  const userCountsQuery = useUserCounts();

  const allRows = useMemo(() => {
    const rawUsers: AdminUserApi[] = Array.isArray(usersQuery.data) ? usersQuery.data : [];
    return rawUsers.map(mapUserRow);
  }, [usersQuery.data]);
  const fetchedAt = usersQuery.dataUpdatedAt;

  const counts = useMemo(() => {
    const api = userCountsQuery.data;
    const countRole = (key: UserRoleKey) => allRows.filter((r) => r.roleKey === key).length;
    const penyewa = api?.penghuni ?? countRole('penyewa');
    const pemilik = api?.owner ?? countRole('pemilik');
    const calonPemilik = countRole('calon_pemilik');
    const admin = api?.admin ?? countRole('admin');
    const semua = api?.total ?? allRows.length;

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

      if (filters.joinedDate) {
        if (!row.createdAtRaw) return false;
        const rowDate = toLocalDateKey(row.createdAtRaw);
        if (rowDate !== filters.joinedDate) return false;
      } else if (filters.timeRange !== 'all' && row.createdAtRaw) {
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
      ...(key === 'timeRange' && value !== 'all' ? { joinedDate: '' } : {}),
      ...(key === 'joinedDate' && value ? { timeRange: 'all' } : {}),
    }));
    setPage(1);
  };

  const applyModalFilters = (next: Pick<AdminUserFilters, 'roleSelect' | 'timeRange' | 'joinedDate'>) => {
    setFilters((prev) => ({
      ...prev,
      tab: 'semua',
      roleSelect: next.roleSelect,
      timeRange: next.joinedDate ? 'all' : next.timeRange,
      joinedDate: next.joinedDate,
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
    applyModalFilters,
    page: safePage,
    pageSize,
    totalPages,
    setPage,
    isLoading: usersQuery.isPending,
    refetch,
  };
}