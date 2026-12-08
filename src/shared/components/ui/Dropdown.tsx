import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react';
import { createPortal } from 'react-dom';
import { Icon } from '@iconify/react';
import { cn } from '@/shared/utils/cn';

export interface DropdownOption<T extends string> {
  value: T;
  label: string;
}

interface DropdownProps<T extends string> {
  id: string;
  value: T;
  options: DropdownOption<T>[];
  onChange: (value: T) => void;
  emptyValue?: T;
  invalid?: boolean;
  size?: 'sm' | 'md';
  className?: string;
  onBlur?: () => void;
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

const TRIGGER = {
  sm: 'py-3 pr-3.5 pl-4 text-xs',
  md: 'h-12 pr-3.5 pl-4 text-sm shadow-xs',
} as const;

const ITEM = { sm: 'px-3 py-2.5 text-xs', md: 'px-3 py-2.5 text-sm' } as const;

export function Dropdown<T extends string>({ id, value, options, onChange, emptyValue = '' as T, invalid = false, size = 'sm', className, onBlur }: DropdownProps<T>) {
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
    setPos(flip ? { left: r.left, width: r.width, bottom: window.innerHeight - r.top + GAP, maxHeight } : { left: r.left, width: r.width, top: r.bottom + GAP, maxHeight });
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
    const last = options.length - 1;
    const moves: Record<string, () => void> = {
      ArrowDown: () => setActive((i) => Math.min(last, i + 1)),
      ArrowUp: () => setActive((i) => Math.max(0, i - 1)),
      Home: () => setActive(0),
      End: () => setActive(last),
      Enter: () => pick(active),
      ' ': () => pick(active),
    };
    if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      close();
    } else if (e.key === 'Tab') {
      close(false);
    } else if (moves[e.key]) {
      e.preventDefault();
      moves[e.key]();
    }
  };

  return (
    <>
      <button
        ref={triggerRef}
        id={id}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-invalid={invalid || undefined}
        aria-controls={open ? listId : undefined}
        aria-activedescendant={open ? `${listId}-${active}` : undefined}
        onClick={() => (open ? close() : openPanel())}
        onKeyDown={onKeyDown}
        onBlur={onBlur}
        className={cn(
          'flex w-full items-center justify-between gap-3 rounded-xl border bg-white text-left font-medium outline-none transition',
          TRIGGER[size],
          open
            ? 'border-brand ring-3 ring-brand/15'
            : invalid
              ? 'border-danger focus-visible:ring-3 focus-visible:ring-danger/15'
              : 'border-line hover:border-slate-400 focus-visible:border-brand focus-visible:ring-3 focus-visible:ring-brand/15',
          value !== emptyValue ? 'text-ink' : 'text-muted',
          className,
        )}
      >
        <span className="truncate">{selected?.label}</span>
        <Icon
          icon="material-symbols:keyboard-arrow-down"
          className={cn('size-5 shrink-0 text-muted transition-transform duration-200', open && 'rotate-180 text-brand')}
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
              return (
                <li
                  key={`${o.value}-${o.label}`}
                  id={`${listId}-${i}`}
                  role="option"
                  aria-selected={isSelected}
                  data-active={i === active}
                  onMouseEnter={() => setActive(i)}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => pick(i)}
                  className={cn(
                    'flex cursor-pointer items-center justify-between gap-2 rounded-lg transition-colors',
                    ITEM[size],
                    i === active ? 'bg-[#F0FDFA]' : 'bg-transparent',
                    isSelected ? 'font-semibold text-[#0F766E]' : 'font-medium text-ink',
                  )}
                >
                  <span className="truncate">{o.label}</span>
                  {isSelected && <Icon icon="material-symbols:check" className="size-4 shrink-0 text-brand" aria-hidden="true" />}
                </li>
              );
            })}
          </ul>,
          document.body,
        )}
    </>
  );
}
