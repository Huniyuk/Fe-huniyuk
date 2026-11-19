import { useEffect, useRef, type ReactNode } from 'react';
import { Icon } from '@iconify/react';
import { cn } from '@/shared/utils/cn';

interface ActionDialogProps {
  open: boolean;
  onClose: () => void;
  /** Path ilustrasi (public/images/illustrations). */
  illustration?: string;
  title: string;
  description: ReactNode;
  /** Tombol aksi di bawah. */
  children: ReactNode;
  className?: string;
}

/**
 * Popup aksi (desain Figma: Hapus, Berhasil, dll). Memakai <dialog> native:
 * Esc, fokus keyboard, dan backdrop sudah ditangani browser.
 */
export function ActionDialog({ open, onClose, illustration, title, description, children, className }: ActionDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => {
        // Klik di backdrop (di luar kotak) menutup dialog.
        if (e.target === e.currentTarget) onClose();
      }}
      aria-labelledby="action-dialog-title"
      className={cn(
        'm-auto w-[389px] max-w-[calc(100%-2rem)] overflow-visible rounded-3xl border border-slate-200/90 bg-white p-0 shadow-[0_20px_25px_-5px_rgba(0,0,0,0.1),0_8px_10px_-6px_rgba(0,0,0,0.1)] backdrop:bg-slate-900/50 backdrop:backdrop-blur-[2px]',
        'open:animate-[dialog-in_160ms_ease-out]',
        className,
      )}
    >
      <div className="relative flex flex-col items-center p-7 text-center">
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup dialog"
          className="absolute top-4 right-4 flex size-8 items-center justify-center rounded-full text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
        >
          <Icon icon="material-symbols:close" className="size-4" aria-hidden="true" />
        </button>

        <div className="flex h-[146px] items-start justify-center pb-4">
          {illustration && <img src={illustration} alt="" className="size-[130px]" />}
        </div>
        <h2 id="action-dialog-title" className="pb-1 text-lg leading-7 font-bold text-slate-900">
          {title}
        </h2>
        <div className="pb-6 text-sm leading-5 text-slate-500">{description}</div>
        <div className="flex w-full gap-3">{children}</div>
      </div>
    </dialog>
  );
}
