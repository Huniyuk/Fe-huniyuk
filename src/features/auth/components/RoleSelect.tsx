import type { UseFormRegisterReturn } from 'react-hook-form';
import { ROLES } from '@/shared/types/role.type';
import type { RegisterRole } from '@/features/auth/types/auth.type';

const OPTIONS: { value: RegisterRole; label: string }[] = [
  { value: ROLES.USER, label: 'Penghuni Kos' },
  { value: ROLES.OWNER, label: 'Pemilik Kos' },
];

/** Pilihan role saat daftar, tampil seperti segmented control (radio native + RHF). */
export function RoleSelect({ registration, error }: { registration: UseFormRegisterReturn; error?: string }) {
  return (
    <fieldset className="flex flex-col gap-1.5">
      <legend className="mb-1.5 text-xs font-semibold text-slate-700">
        Daftar sebagai<span className="text-alert">*</span>
      </legend>
      <div className="grid grid-cols-2 gap-2">
        {OPTIONS.map((opt) => (
          <label
            key={opt.value}
            className="flex cursor-pointer items-center justify-center rounded-xl border border-slate-300 bg-white px-3 py-3 text-sm font-semibold text-slate-600 transition hover:border-slate-400 has-[:checked]:border-teal-600 has-[:checked]:bg-teal-50 has-[:checked]:text-teal-800 has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-teal-600/20"
          >
            <input type="radio" value={opt.value} className="sr-only" {...registration} />
            {opt.label}
          </label>
        ))}
      </div>
      {error && (
        <p className="text-xs text-red-600" role="alert">
          {error}
        </p>
      )}
    </fieldset>
  );
}
