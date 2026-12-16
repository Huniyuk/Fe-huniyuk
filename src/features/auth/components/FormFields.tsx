import { useState, type ComponentProps, type ReactNode } from 'react';
import { Icon } from '@iconify/react';
import { cn } from '@/shared/utils/cn';
import { Input } from '@/shared/components/ui/Input';
import { Label } from '@/shared/components/ui/Label';

interface FormFieldProps {
  id: string;
  label: string;
  required?: boolean;
  aside?: ReactNode;
  error?: string;
  children: ReactNode;
}

export function FormField({ id, label, required, aside, error, children }: FormFieldProps) {
  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-center justify-between gap-2">
        <Label htmlFor={id} className="text-[13px]">
          {label}
          {required && <span className="text-alert">*</span>}
        </Label>
        {aside}
      </div>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-[11px] leading-4 text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export function PasswordInput({ className, ...props }: ComponentProps<'input'>) {
  const [visible, setVisible] = useState(false);
  return (
    <div className="relative">
      <Input {...props} type={visible ? 'text' : 'password'} className={cn('pr-10', className)} />
      <button
        type="button"
        onClick={() => setVisible((v) => !v)}
        aria-label={visible ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
        aria-pressed={visible}
        className="absolute inset-y-0 right-0 flex items-center px-3 text-slate-400 hover:text-slate-600"
      >
        <Icon
          icon={visible ? 'material-symbols:visibility-outline' : 'material-symbols:visibility-off-outline'}
          className="size-[18px]"
          aria-hidden="true"
        />
      </button>
    </div>
  );
}

interface CheckboxFieldProps extends ComponentProps<'input'> {
  id: string;
  error?: string;
  children: ReactNode;
}

export function CheckboxField({ id, error, children, ...props }: CheckboxFieldProps) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="flex items-start gap-2 text-xs font-medium text-slate-600">
        <input
          id={id}
          type="checkbox"
          className="mt-0.5 size-4 shrink-0 cursor-pointer rounded accent-teal-600"
          {...props}
        />
        <span>{children}</span>
      </label>
      {error && (
        <p className="text-[11px] leading-4 text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
