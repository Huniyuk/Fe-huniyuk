import { cn } from '@/shared/utils/cn';
import { fieldBox, fieldError, fieldLabel } from '@/features/owner-dashboard/components/laporan/ReportSubject';

interface NoteFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  placeholder?: string;
  rows?: number;
  max?: number;
  required?: boolean;
}

export function NoteField({ id, label, value, onChange, error, placeholder, rows = 4, max = 500, required }: NoteFieldProps) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between gap-3">
        <label htmlFor={id} className={fieldLabel}>
          {label} {required && <span className="text-danger">*</span>}
        </label>
        <span className="text-2xs text-muted">
          {value.length} / {max} karakter
        </span>
      </div>
      <textarea
        id={id}
        rows={rows}
        maxLength={max}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={error ? true : undefined}
        placeholder={placeholder}
        className={cn(fieldBox, 'resize-none')}
      />
      {error && <span className={fieldError}>{error}</span>}
    </div>
  );
}
