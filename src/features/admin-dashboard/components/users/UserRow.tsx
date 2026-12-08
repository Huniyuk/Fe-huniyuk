import { Icon } from '@iconify/react';
import { SafeImage } from '@/shared/components/ui/SafeImage';
import type { AdminUserRowData } from '@/features/admin-dashboard/types/admin-users.type';

const TONE_CLASSES: Record<AdminUserRowData['avatarTone'], string> = {
  brand: 'bg-brand/12 text-brand',
  sky: 'bg-sky-100 text-sky-700',
  amber: 'bg-amber-100 text-amber-700',
  violet: 'bg-violet-100 text-violet-700',
};

const ROLE_BADGE_CLASSES: Record<AdminUserRowData['roleKey'], string> = {
  pemilik: 'bg-brand/10 text-brand',
  penyewa: 'bg-surface-mid text-body',
  calon_pemilik: 'bg-amber-50 text-amber-700 border border-amber-200/70',
  admin: 'bg-violet-50 text-violet-700',
};

interface UserRowProps {
  user: AdminUserRowData;
  onSelect: (user: AdminUserRowData) => void;
}

export function UserRow({ user, onSelect }: UserRowProps) {
  return (
    <tr
      onClick={() => onSelect(user)}
      className="cursor-pointer border-b border-line/70 transition-colors last:border-none hover:bg-surface-mid/40"
    >
      <td className="px-5 py-4">
        <div className="flex items-center gap-3.5">
          <SafeImage
            src={user.avatar}
            alt={user.name}
            className="size-10 shrink-0 rounded-full object-cover"
            fallback={
              <div className={`flex size-10 shrink-0 items-center justify-center rounded-full text-xs font-extrabold ${TONE_CLASSES[user.avatarTone]}`}>
                {user.initials}
              </div>
            }
          />

          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <p className="truncate text-sm font-bold text-ink">{user.name}</p>
              {user.pendingReview ? (
                <span title="Menunggu Verifikasi" className="inline-flex shrink-0">
                  <Icon icon="material-symbols:schedule-outline" className="size-4 text-amber-500" />
                </span>
              ) : user.verified ? (
                <span title="Terverifikasi" className="inline-flex shrink-0">
                  <Icon icon="material-symbols:check-circle-outline" className="size-4 text-brand" />
                </span>
              ) : null}
            </div>
            <div className="mt-1 flex flex-wrap items-center gap-1.5">
              <span className="text-2xs font-medium text-muted">{user.displayId}</span>
              <span className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${ROLE_BADGE_CLASSES[user.roleKey]}`}>
                {user.roleLabel}
              </span>
            </div>
          </div>
        </div>
      </td>

      <td className="px-4 py-4 whitespace-nowrap">
        <div className="inline-flex items-center gap-2 text-xs font-medium text-ink">
          <Icon icon="material-symbols:call-outline" className="size-4 text-brand" />
          <span>{user.phone}</span>
        </div>
      </td>

      <td className="px-4 py-4">
        <div className="inline-flex items-center gap-2 text-xs font-medium text-body">
          <Icon icon="material-symbols:mail-outline" className="size-4 shrink-0 text-brand" />
          <span className="truncate">{user.email}</span>
        </div>
      </td>

      <td className="px-4 py-4">
        <p className="text-xs font-bold text-ink">{user.relatedPrimary}</p>
        <p className="mt-0.5 text-2xs text-muted">{user.relatedSecondary}</p>
      </td>

      <td className="px-5 py-4 whitespace-nowrap">
        <p className="text-xs font-semibold text-ink">{user.joinedDate}</p>
        <p
          className={`mt-0.5 text-2xs font-medium ${
            user.activityTone === 'amber'
              ? 'text-amber-600'
              : user.activityTone === 'brand'
                ? 'text-brand'
                : 'text-muted'
          }`}
        >
          {user.activityText}
        </p>
      </td>

      <td className="px-4 py-4 text-right whitespace-nowrap">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onSelect(user);
          }}
          aria-label={`Lihat detail ${user.name}`}
          className="inline-flex items-center gap-1 rounded-lg bg-surface-low px-2.5 py-1.5 text-xs font-semibold text-brand transition hover:bg-surface-mid"
        >
          <Icon icon="material-symbols:visibility-outline" className="size-4" aria-hidden="true" />
          Detail
        </button>
      </td>
    </tr>
  );
}