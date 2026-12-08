import { Controller, type Control, type FieldValues, type Path } from 'react-hook-form';
import { Dropdown } from '@/shared/components/ui/Dropdown';
import { BANKS } from '@/features/account/data/profile.data';

interface BankSelectProps<T extends FieldValues> {
  control: Control<T>;
  name: Path<T>;
  current?: string;
  invalid?: boolean;
}

export function BankSelect<T extends FieldValues>({ control, name, current, invalid }: BankSelectProps<T>) {
  const extra = current && !BANKS.some((b) => b === current) ? [current] : [];
  const options = [{ value: '', label: 'Pilih bank' }, ...[...extra, ...BANKS].map((b) => ({ value: b, label: b }))];

  return (
    <Controller
      control={control}
      name={name}
      render={({ field }) => (
        <Dropdown
          id={name}
          size="md"
          value={(field.value as string | undefined) ?? ''}
          options={options}
          onChange={field.onChange}
          onBlur={field.onBlur}
          invalid={invalid}
        />
      )}
    />
  );
}
