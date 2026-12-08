import type { ReactNode } from 'react';

export const bookingInputClass =
  'h-10 w-full rounded-lg bg-surface-low px-3 text-sm text-ink outline-none placeholder:text-subtle focus:ring-2 focus:ring-brand/30 aria-invalid:ring-2 aria-invalid:ring-danger/40';

const labelClass = 'text-2xs font-semibold text-ink';

interface FieldBlockProps {
  id?: string;
  label: string;
  error?: string;
  children: ReactNode;
  labelTone?: string;
  aside?: ReactNode;
}

export function FieldBlock({ id, label, error, children, labelTone = labelClass, aside }: FieldBlockProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between gap-2">
        {id ? (
          <label htmlFor={id} className={labelTone}>
            {label}
          </label>
        ) : (
          <p className={labelTone}>{label}</p>
        )}
        {aside}
      </div>
      {children}
      {error && (
        <p role="alert" className="text-2xs text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
