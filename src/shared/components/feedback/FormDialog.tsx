import { useEffect, useId, useRef, type FormEvent, type ReactNode } from 'react';
import { Icon } from '@iconify/react';
import { cn } from '@/shared/utils/cn';

const TONE = {
  danger: { header: 'bg-linear-to-r from-danger-soft/70 to-white', icon: 'bg-danger-soft text-danger', subtitle: 'text-danger' },
  brand: { header: 'bg-linear-to-r from-teal-50 to-white', icon: 'bg-brand text-white', subtitle: 'text-brand-green' },
} as const;

interface FormDialogProps {
  open: boolean;
  onClose: () => void;
  onSubmit: () => void;
  tone?: keyof typeof TONE;
  icon: string;
  title: string;
  subtitle: string;
  children: ReactNode;
  footer: ReactNode;
}

export function FormDialog({ open, onClose, onSubmit, tone = 'brand', icon, title, subtitle, children, footer }: FormDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const t = TONE[tone];

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit();
  };

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      aria-labelledby={titleId}
      className="m-auto w-[592px] max-w-[calc(100%-2rem)] overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-0 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)] backdrop:bg-slate-900/50 backdrop:backdrop-blur-[2px] open:animate-[dialog-in_160ms_ease-out]"
    >
      <form onSubmit={submit} noValidate className="flex max-h-[calc(100dvh-2rem)] flex-col">
        <header className={cn('flex items-start gap-4 border-b border-slate-200/70 px-6 py-5 sm:px-7', t.header)}>
          <span className={cn('flex size-11 shrink-0 items-center justify-center rounded-xl', t.icon)}>
            <Icon icon={icon} className="size-6" aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1">
            <h2 id={titleId} className="text-lg leading-7 font-bold text-ink">
              {title}
            </h2>
            <p className={cn('text-xs', t.subtitle)}>{subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup"
            className="flex size-8 shrink-0 items-center justify-center rounded-full text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
          >
            <Icon icon="material-symbols:close" className="size-5" aria-hidden="true" />
          </button>
        </header>
        <div className="flex flex-col gap-5 overflow-y-auto px-6 py-6 sm:px-7">{children}</div>
        <footer className="flex justify-end gap-3 border-t border-slate-200/70 bg-surface-low/60 px-6 py-4 sm:px-7">{footer}</footer>
      </form>
    </dialog>
  );
}
