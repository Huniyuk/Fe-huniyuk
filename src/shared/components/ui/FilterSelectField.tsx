import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react';
import { createPortal } from 'react-dom';
import { Icon } from '@iconify/react';
import { cn } from '@/shared/utils/cn';

interface FilterSelectFieldProps<T extends string> {
  id: string;
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (value: T) => void;
  /** Nilai yang dianggap "belum difilter" (teks abu-abu). Default: string kosong. */
  emptyValue?: T;
}

interface PanelPos {
  left: number;
  width: number;
  top?: number;
  bottom?: number;
  maxHeight: number;
}

const GAP = 6;
const MAX_PANEL = 264;

/** Dropdown custom bergaya Figma untuk di dalam FilterModalShell (menggantikan <select> bawaan browser). */
export function FilterSelectField<T extends string>({
  id,
  label,
  value,
  options,
  onChange,
  emptyValue = '' as T,
}: FilterSelectFieldProps<T>) {
  const listId = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLUListElement>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [pos, setPos] = useState<PanelPos | null>(null);

  const selectedIndex = Math.max(0, options.findIndex((o) => o.value === value));
  const selected = options[selectedIndex];

  const measure = useCallback(() => {
    const el = triggerRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const below = window.innerHeight - r.bottom - GAP - 12;
    const above = r.top - GAP - 12;
    const flip = below < 160 && above > below;
    const maxHeight = Math.min(MAX_PANEL, flip ? above : below);
    setPos(
      flip
        ? { left: r.left, width: r.width, bottom: window.innerHeight - r.top + GAP, maxHeight }
        : { left: r.left, width: r.width, top: r.bottom + GAP, maxHeight },
    );
  }, []);

  const openPanel = () => {
    setActive(selectedIndex);
    measure();
    setOpen(true);
  };

  const close = useCallback((refocus = true) => {
    setOpen(false);
    if (refocus) triggerRef.current?.focus();
  }, []);

  useLayoutEffect(() => {
    if (!open) return;
    panelRef.current?.querySelector<HTMLElement>('[data-active="true"]')?.scrollIntoView({ block: 'nearest' });
  }, [open, active]);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: MouseEvent) => {
      const t = e.target as Node;
      if (triggerRef.current?.contains(t) || panelRef.current?.contains(t)) return;
      close(false);
    };
    const onMove = () => measure();
    document.addEventListener('mousedown', onPointer);
    window.addEventListener('resize', onMove);
    window.addEventListener('scroll', onMove, true);
    return () => {
      document.removeEventListener('mousedown', onPointer);
      window.removeEventListener('resize', onMove);
      window.removeEventListener('scroll', onMove, true);
    };
  }, [open, close, measure]);

  const pick = (i: number) => {
    onChange(options[i].value);
    close();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (!open) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) {
        e.preventDefault();
        openPanel();
      }
      return;
    }
    switch (e.key) {
      case 'Escape':
        e.preventDefault();
        e.stopPropagation(); // jangan ikut menutup modal
        close();
        break;
      case 'ArrowDown':
        e.preventDefault();
        setActive((i) => Math.min(options.length - 1, i + 1));
        break;
      case 'ArrowUp':
        e.preventDefault();
        setActive((i) => Math.max(0, i - 1));
        break;
      case 'Home':
        e.preventDefault();
        setActive(0);
        break;
      case 'End':
        e.preventDefault();
        setActive(options.length - 1);
        break;
      case 'Enter':
      case ' ':
        e.preventDefault();
        pick(active);
        break;
      case 'Tab':
        close(false);
        break;
    }
  };

  return (
    <div>
      <label htmlFor={id} className="block text-sm font-bold text-[#1E293B]">
        {label}
      </label>
      <button
        ref={triggerRef}
        id={id}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-activedescendant={open ? `${listId}-${active}` : undefined}
        onClick={() => (open ? close() : openPanel())}
        onKeyDown={onKeyDown}
        className={cn(
          'mt-2 flex w-full items-center justify-between gap-3 rounded-xl border bg-white py-3 pr-3.5 pl-4 text-left text-xs font-medium outline-none transition',
          open
            ? 'border-[#0D9488] ring-2 ring-[#0D9488]/20'
            : 'border-slate-300 hover:border-slate-400 focus-visible:border-[#0D9488] focus-visible:ring-2 focus-visible:ring-[#0D9488]/20',
          value !== emptyValue ? 'text-[#1E293B]' : 'text-slate-400',
        )}
      >
        <span className="truncate">{selected?.label}</span>
        <Icon
          icon="material-symbols:keyboard-arrow-down"
          className={cn('size-5 shrink-0 text-slate-500 transition-transform duration-200', open && 'rotate-180 text-[#0D9488]')}
          aria-hidden="true"
        />
      </button>

      {open &&
        pos &&
        createPortal(
          <ul
            ref={panelRef}
            id={listId}
            role="listbox"
            aria-labelledby={id}
            onKeyDown={onKeyDown}
            style={{ left: pos.left, width: pos.width, top: pos.top, bottom: pos.bottom, maxHeight: pos.maxHeight }}
            className="fixed z-[70] overflow-y-auto rounded-xl border border-slate-200 bg-white p-1.5 shadow-[0_12px_32px_-8px_rgba(15,118,110,0.25),0_4px_12px_-4px_rgba(15,23,42,0.12)]"
          >
            {options.map((o, i) => {
              const isSelected = o.value === value;
              const isActive = i === active;
              return (
                <li
                  key={o.label}
                  id={`${listId}-${i}`}
                  role="option"
                  aria-selected={isSelected}
                  data-active={isActive}
                  onMouseEnter={() => setActive(i)}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => pick(i)}
                  className={cn(
                    'flex cursor-pointer items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-xs transition-colors',
                    isActive ? 'bg-[#F0FDFA]' : 'bg-transparent',
                    isSelected ? 'font-semibold text-[#0F766E]' : 'font-medium text-[#1E293B]',
                  )}
                >
                  <span className="truncate">{o.label}</span>
                  {isSelected && <Icon icon="material-symbols:check" className="size-4 shrink-0 text-[#0D9488]" aria-hidden="true" />}
                </li>
              );
            })}
          </ul>,
          document.body,
        )}
    </div>
  );
}

export function FilterResetButton({ onClick }: { onClick: () => void }) {
  return (
    <div>
      <button
        type="button"
        onClick={onClick}
        className="text-xs font-semibold text-[#0D9488] transition hover:text-[#0F766E] hover:underline"
      >
        Reset Semua
      </button>
    </div>
  );
}
