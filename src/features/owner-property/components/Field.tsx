import type { ReactNode } from 'react';
import { cn } from '@/shared/utils/cn';
import { fieldError, fieldLabel } from '@/shared/components/form/form-styles';

interface FieldProps {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  hint?: ReactNode;
  className?: string;
  children: ReactNode;
}

export function Field({ id, label, required, error, hint, className, children }: FieldProps) {
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <label htmlFor={id} className={fieldLabel}>
        {label} {required && <span className="text-danger">*</span>}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className={fieldError}>
          {error}
        </p>
      ) : (
        hint && <p className="text-2xs text-muted">{hint}</p>
      )}
    </div>
  );
}
