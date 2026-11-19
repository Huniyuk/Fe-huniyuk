import type { ReactNode } from 'react';
import { Icon } from '@iconify/react';

interface FieldProps {
  id: string;
  label: string;
  /** Teks kecil di samping label (Figma: "Sesuai identitas KTP"). */
  aside?: string;
  hint?: string;
  error?: string;
  children: ReactNode;
}

export function Field({ id, label, aside, hint, error, children }: FieldProps) {
  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      <div className="flex items-baseline justify-between gap-2">
        <label htmlFor={id} className="text-sm font-semibold text-ink">
          {label}
        </label>
        {aside && <span className="text-xs text-muted">{aside}</span>}
      </div>
      {children}
      {error ? (
        <p role="alert" className="text-xs font-medium text-danger">
          {error}
        </p>
      ) : (
        hint && <p className="text-xs text-muted">{hint}</p>
      )}
    </div>
  );
}

export function SelectChevron() {
  return <Icon icon="material-symbols:keyboard-arrow-down" className="pointer-events-none absolute top-3.5 right-3.5 size-5 text-muted" aria-hidden="true" />;
}

interface SectionHeadingProps {
  icon: string;
  title: string;
  description?: string;
  badge?: string;
}

export function SectionHeading({ icon, title, description, badge }: SectionHeadingProps) {
  return (
    <div className="flex flex-col gap-1">
      <div className="flex flex-wrap items-center gap-2">
        <Icon icon={icon} className="size-5 text-brand" aria-hidden="true" />
        <h2 className="text-lg font-bold text-ink">{title}</h2>
        {badge && <span className="rounded-full bg-brand/10 px-2.5 py-0.5 text-2xs font-bold text-brand">{badge}</span>}
      </div>
      {description && <p className="text-sm leading-6 text-body">{description}</p>}
    </div>
  );
}

export function FormActions({ onCancel, submitting }: { onCancel: () => void; submitting: boolean }) {
  return (
    <div className="flex justify-end gap-3 border-t border-line/60 pt-5">
      <button type="button" onClick={onCancel} className="rounded-xl border border-line bg-white px-5 py-2.5 text-sm font-semibold text-ink transition hover:bg-surface-low">
        Batal
      </button>
      <button
        type="submit"
        disabled={submitting}
        className="flex items-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_14px_-6px_rgba(0,104,95,0.5)] transition hover:brightness-110 disabled:opacity-60"
      >
        <Icon icon="material-symbols:save-outline" className="size-4" aria-hidden="true" />
        {submitting ? 'Menyimpan…' : 'Edit profil'}
      </button>
    </div>
  );
}
