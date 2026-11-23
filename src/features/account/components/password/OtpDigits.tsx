import type { ClipboardEvent, KeyboardEvent, RefObject } from 'react';

interface OtpDigitsProps {
  digits: string[];
  onDigitsChange: (digits: string[]) => void;
  inputsRef: RefObject<(HTMLInputElement | null)[]>;
  invalid: boolean;
}

export function OtpDigits({ digits, onDigitsChange, inputsRef, invalid }: OtpDigitsProps) {
  const length = digits.length;
  const focus = (i: number) => inputsRef.current[i]?.focus();

  const onChange = (i: number, raw: string) => {
    const v = raw.replace(/\D/g, '').slice(-1);
    onDigitsChange(digits.map((x, j) => (j === i ? v : x)));
    if (v && i < length - 1) focus(i + 1);
  };

  const onKeyDown = (i: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !digits[i] && i > 0) focus(i - 1);
    if (e.key === 'ArrowLeft' && i > 0) focus(i - 1);
    if (e.key === 'ArrowRight' && i < length - 1) focus(i + 1);
  };

  const onPaste = (e: ClipboardEvent<HTMLInputElement>) => {
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, length);
    if (!pasted) return;
    e.preventDefault();
    onDigitsChange(Array.from({ length }, (_, i) => pasted[i] ?? ''));
    focus(Math.min(pasted.length, length - 1));
  };

  return (
    <div className="grid grid-cols-6 gap-2 sm:gap-3">
      {digits.map((d, i) => (
        <input
          key={i}
          ref={(el) => {
            inputsRef.current[i] = el;
          }}
          value={d}
          onChange={(e) => onChange(i, e.target.value)}
          onKeyDown={(e) => onKeyDown(i, e)}
          onPaste={onPaste}
          inputMode="numeric"
          data-autofocus={i === 0 ? true : undefined}
          autoComplete={i === 0 ? 'one-time-code' : 'off'}
          maxLength={1}
          aria-label={`Digit ke-${i + 1}`}
          aria-invalid={invalid}
          className="h-14 w-full rounded-xl border border-line bg-white text-center text-xl font-bold text-ink outline-none transition focus:border-brand focus:ring-3 focus:ring-brand/15 aria-invalid:border-danger"
        />
      ))}
    </div>
  );
}
