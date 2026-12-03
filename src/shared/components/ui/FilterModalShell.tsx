import { useEffect, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { Icon } from '@iconify/react';

interface FilterModalShellProps {
  open: boolean;
  badgeText: string;
  title: string;
  subtitle: string;
  footerNote?: string;
  applyLabel?: string;
  onClose: () => void;
  onApply: () => void;
  children: ReactNode;
}

export function FilterModalShell({
  open,
  badgeText,
  title,
  subtitle,
  footerNote = 'Filter akan diterapkan pada data yang ditampilkan di halaman ini',
  applyLabel = 'Simpan & Terapkan',
  onClose,
  onApply,
  children,
}: FilterModalShellProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[1px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="shared-filter-modal-title"
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-[500px] flex-col overflow-hidden rounded-[24px] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header gradien mint + dekorasi dua rumah */}
        <div className="relative overflow-hidden bg-gradient-to-r from-[#EFFBF8] via-[#E1F7F1] to-[#CCF2E8] px-6 pt-5 pb-6">
          <svg
            aria-hidden="true"
            viewBox="0 0 220 120"
            fill="none"
            className="pointer-events-none absolute top-1 right-4 h-28 w-52 text-[#7ED4BF]/35"
          >
            <path
              d="M28 48L58 24L88 48V82H28V48Z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <circle cx="58" cy="43" r="4.5" stroke="currentColor" strokeWidth="2" />
            <path d="M50 82V63H66V82" stroke="currentColor" strokeWidth="2" />
            <path
              d="M118 68L152 40L186 68V108H118V68Z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <circle cx="152" cy="61" r="5" stroke="currentColor" strokeWidth="2" />
            <path d="M142 108V86H162V108" stroke="currentColor" strokeWidth="2" />
          </svg>

          <div className="relative flex items-start justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#99DFCE] bg-[#DDF6EF]/90 px-3 py-1 text-xs font-semibold text-[#0F766E]">
              <span className="size-1.5 rounded-full bg-[#0D9488]" />
              {badgeText}
            </span>

            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup modal filter"
              className="rounded-lg p-1 text-slate-500 transition hover:bg-white/60 hover:text-slate-800"
            >
              <Icon icon="material-symbols:close" className="size-5" />
            </button>
          </div>

          <div className="relative mt-3.5">
            <h2 id="shared-filter-modal-title" className="text-[22px] font-bold tracking-tight text-[#1E293B]">
              {title}
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-[#64748B]">{subtitle}</p>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">{children}</div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 bg-white px-6 py-4">
          <div className="flex max-w-[215px] items-start gap-2 text-[11px] leading-snug text-[#64748B]">
            <Icon icon="material-symbols:schedule-outline" className="mt-0.5 size-4 shrink-0 text-[#0D9488]" />
            <span>{footerNote}</span>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-[#0D9488] bg-white px-4 py-2.5 text-xs font-semibold text-[#0D9488] transition hover:bg-[#F0FDFA]"
            >
              Batal
            </button>
            <button
              type="button"
              onClick={onApply}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0D9488] px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#0F766E]"
            >
              <Icon icon="material-symbols:add" className="size-4" />
              <span>{applyLabel}</span>
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
