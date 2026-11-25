import { Icon } from '@iconify/react';
import { cn } from '@/shared/utils/cn';
import { CATEGORY_META, DEFAULT_CATEGORY } from '@/features/notifications/data/notifications.data';
import { NotificationActions } from '@/features/notifications/components/NotificationActions';
import type { AppNotification } from '@/features/notifications/types/notification.type';

function Body({ text, highlight }: { text: string; highlight?: string }) {
  if (!highlight || !text.includes(highlight)) return <>{text}</>;
  const [before, ...rest] = text.split(highlight);
  return (
    <>
      {before}
      <strong className="rounded bg-surface-mid px-1 font-mono font-bold text-brand">{highlight}</strong>
      {rest.join(highlight)}
    </>
  );
}

interface NotificationCardProps {
  item: AppNotification;
  onRead: (id: string) => void;
  onDelete: (id: string) => void;
  deleting: boolean;
}

export function NotificationCard({ item, onRead, onDelete, deleting }: NotificationCardProps) {
  const meta = CATEGORY_META[item.category] ?? DEFAULT_CATEGORY;
  const markRead = () => {
    if (!item.read) onRead(item.id);
  };

  return (
    <article
      onClick={markRead}
      className={cn(
        'relative flex gap-4 rounded-3xl border bg-white p-5 transition sm:p-6',
        item.read ? 'border-line/50' : 'border-brand/25 shadow-[0_12px_30px_-16px_rgba(0,104,95,0.35)]',
        deleting && 'opacity-50',
      )}
    >
      {!item.read && <span className="absolute top-6 right-14 size-2.5 rounded-full bg-danger" aria-label="Belum dibaca" />}
      <button
        type="button"
        aria-label={`Hapus notifikasi ${item.title}`}
        disabled={deleting}
        onClick={(e) => {
          e.stopPropagation();
          onDelete(item.id);
        }}
        className="absolute top-4 right-4 flex size-8 items-center justify-center rounded-lg text-muted transition hover:bg-danger-soft hover:text-danger"
      >
        <Icon icon="material-symbols:delete-outline" className="size-5" aria-hidden="true" />
      </button>
      <span className={cn('flex size-12 shrink-0 items-center justify-center rounded-2xl', meta.tone)}>
        <Icon icon={meta.icon} className="size-6" aria-hidden="true" />
      </span>

      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <div className="flex flex-col gap-1 pr-14">
          <div className="flex flex-wrap items-center gap-2">
            <span className={cn('rounded-full px-2.5 py-0.5 text-2xs font-bold tracking-[0.06em] uppercase', item.tagTone)}>{item.tag}</span>
            <span className="text-xs text-muted">{item.time}</span>
          </div>
          <h3 className={cn('text-base leading-6 text-ink sm:text-lg', item.read ? 'font-semibold' : 'font-bold')}>{item.title}</h3>
          <p className="text-sm leading-6 whitespace-pre-line text-body">
            <Body text={item.body} highlight={item.highlight} />
          </p>
        </div>

        {(item.actions.length > 0 || item.footnote) && (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <NotificationActions actions={item.actions} read={item.read} onAcknowledge={markRead} />
            {item.footnote && <span className="text-xs text-muted">{item.footnote}</span>}
          </div>
        )}
      </div>
    </article>
  );
}
