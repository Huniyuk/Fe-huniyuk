import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { cn } from '@/shared/utils/cn';
import { usePrintKuitansi } from '@/features/tagihan';
import type { NotificationAction } from '@/features/notifications/types/notification.type';

const base = 'flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition';
const primary = `${base} bg-brand text-white shadow-[0_8px_14px_-6px_rgba(0,104,95,0.5)] hover:brightness-110`;
const secondary = `${base} border border-line bg-white text-ink hover:border-brand hover:text-brand disabled:opacity-60`;

interface NotificationActionsProps {
  actions: NotificationAction[];
  read: boolean;
  onAcknowledge: () => void;
}

export function NotificationActions({ actions, read, onAcknowledge }: NotificationActionsProps) {
  const kuitansi = usePrintKuitansi();

  return (
    <div className="flex flex-wrap items-center gap-2">
      {actions.map((a) => {
        switch (a.kind) {
          case 'link':
            return (
              <Link key={a.label} to={a.to} onClick={onAcknowledge} className={a.primary ? primary : secondary}>
                {a.icon && <Icon icon={a.icon} className="size-4" aria-hidden="true" />}
                {a.label}
              </Link>
            );
          case 'ack':
            return (
              <button
                key={a.label}
                type="button"
                onClick={onAcknowledge}
                disabled={read}
                className={cn('flex items-center gap-1 text-sm font-bold', read ? 'cursor-default text-muted' : 'text-brand hover:underline')}
              >
                {read ? 'Sudah dikonfirmasi' : a.label}
                <Icon icon="material-symbols:check" className="size-4" aria-hidden="true" />
              </button>
            );
          case 'download':
            return (
              <button
                key={a.label}
                type="button"
                disabled={kuitansi.pendingId === a.tagihanId}
                onClick={() => {
                  onAcknowledge();
                  kuitansi.print(a.tagihanId);
                }}
                className={secondary}
              >
                <Icon icon="material-symbols:download" className="size-4" aria-hidden="true" />
                {a.label}
                {a.note && <span className="text-xs font-normal text-muted">{a.note}</span>}
              </button>
            );
        }
      })}
    </div>
  );
}
