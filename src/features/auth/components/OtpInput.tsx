import { useRef, type ChangeEvent, type KeyboardEvent } from 'react';

interface OtpInputProps {
  value: string[];
  onChange: (value: string[]) => void;
}

/** Input kode verifikasi per digit; mendukung tempel (paste) & navigasi panah. */
export function OtpInput({ value, onChange }: OtpInputProps) {
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  const length = value.length;

  const handleChange = (index: number, e: ChangeEvent<HTMLInputElement>) => {
    const digits = e.target.value.replace(/\D/g, '');
    const next = value.slice();
    if (!digits) {
      next[index] = '';
      onChange(next);
      return;
    }
    digits
      .split('')
      .slice(0, length - index)
      .forEach((d, i) => {
        next[index + i] = d;
      });
    onChange(next);
    refs.current[Math.min(index + digits.length, length - 1)]?.focus();
  };

  const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !value[index] && index > 0) refs.current[index - 1]?.focus();
    if (e.key === 'ArrowLeft' && index > 0) refs.current[index - 1]?.focus();
    if (e.key === 'ArrowRight' && index < length - 1) refs.current[index + 1]?.focus();
  };

  return (
    <div className="grid grid-cols-6 gap-2 sm:gap-3" role="group" aria-label={`Kode verifikasi ${length} digit`}>
      {value.map((digit, i) => (
        <input
          key={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
          value={digit}
          onChange={(e) => handleChange(i, e)}
          onKeyDown={(e) => handleKeyDown(i, e)}
          onFocus={(e) => e.target.select()}
          inputMode="numeric"
          autoComplete={i === 0 ? 'one-time-code' : 'off'}
          aria-label={`Digit ${i + 1}`}
          className="aspect-[69/78] w-full rounded-lg border border-[#ccc] bg-white text-center text-2xl font-bold text-[#3a3541] outline-none focus:border-teal-600 focus:ring-3 focus:ring-teal-600/15"
        />
      ))}
    </div>
  );
}
