import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { toast } from 'sonner';
import { cn } from '@/shared/utils/cn';
import type { NotificationAction } from '@/features/notifications/data/notifications.data';

const base = 'flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition';
const primary = `${base} bg-brand text-white shadow-[0_8px_14px_-6px_rgba(0,104,95,0.5)] hover:brightness-110`;
const secondary = `${base} border border-line bg-white text-ink hover:border-brand hover:text-brand`;

async function copyText(value: string, message: string) {
  try {
    await navigator.clipboard.writeText(value);
    toast.success(message);
  } catch {
    toast.error('Gagal menyalin. Salin manual: ' + value);
  }
}

interface NotificationActionsProps {
  actions: NotificationAction[];
  read: boolean;
  onAcknowledge: () => void;
}

export function NotificationActions({ actions, read, onAcknowledge }: NotificationActionsProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {actions.map((a) => {
        switch (a.kind) {
          case 'link': {
            const content = (
              <>
                {a.icon && <Icon icon={a.icon} className="size-4" aria-hidden="true" />}
                {a.label}
              </>
            );
            const cls = a.primary ? primary : secondary;
            return a.to.startsWith('http') ? (
              <a key={a.label} href={a.to} target="_blank" rel="noopener noreferrer" className={cls}>
                {content}
              </a>
            ) : (
              <Link key={a.label} to={a.to} className={cls}>
                {content}
              </Link>
            );
          }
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
              <button key={a.label} type="button" onClick={() => toast.info('Kuitansi PDF akan tersedia setelah endpoint tagihan siap.')} className={secondary}>
                <Icon icon="material-symbols:download" className="size-4" aria-hidden="true" />
                {a.label}
                <span className="text-xs font-normal text-muted">{a.note}</span>
              </button>
            );
          case 'copy':
            return (
              <button key={a.label} type="button" onClick={() => void copyText(a.value, `Kode ${a.value} disalin.`)} className={secondary}>
                <Icon icon="material-symbols:content-copy-outline" className="size-4" aria-hidden="true" />
                {a.label}
              </button>
            );
          case 'share':
            return (
              <button
                key={a.label}
                type="button"
                onClick={() => {
                  if (typeof navigator.share === 'function') {
                    navigator.share({ text: a.value }).catch(() => undefined);
                  } else {
                    void copyText(a.value, 'Pesan referral disalin, tinggal tempel ke teman.');
                  }
                }}
                className={primary}
              >
                <Icon icon="material-symbols:share-outline" className="size-4" aria-hidden="true" />
                {a.label}
              </button>
            );
        }
      })}
    </div>
  );
}
