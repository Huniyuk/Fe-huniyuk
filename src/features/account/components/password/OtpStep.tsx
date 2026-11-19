import { useEffect, useRef, useState, type ClipboardEvent, type KeyboardEvent } from 'react';
import { Icon } from '@iconify/react';
import { toast } from 'sonner';

const LENGTH = 6;
const RESEND_SECONDS = 60;

interface OtpStepProps {
  destination: string;
  onCancel: () => void;
  onVerified: () => void;
}

/**
 * Langkah 1: verifikasi OTP 6 digit. Backend belum punya endpoint OTP,
 * jadi kode 6 digit apa pun diterima (demo) — sambungkan ke API saat tersedia.
 */
export function OtpStep({ destination, onCancel, onVerified }: OtpStepProps) {
  const [digits, setDigits] = useState<string[]>(() => Array(LENGTH).fill(''));
  const [seconds, setSeconds] = useState(RESEND_SECONDS);
  const [error, setError] = useState<string | null>(null);
  const refs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (seconds <= 0) return;
    const t = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [seconds]);

  useEffect(() => refs.current[0]?.focus(), []);

  const setAt = (i: number, v: string) => {
    setError(null);
    setDigits((d) => d.map((x, j) => (j === i ? v : x)));
  };

  const onChange = (i: number, raw: string) => {
    const v = raw.replace(/\D/g, '').slice(-1);
    setAt(i, v);
    if (v && i < LENGTH - 1) refs.current[i + 1]?.focus();
  };

  const onKeyDown = (i: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !digits[i] && i > 0) refs.current[i - 1]?.focus();
    if (e.key === 'ArrowLeft' && i > 0) refs.current[i - 1]?.focus();
    if (e.key === 'ArrowRight' && i < LENGTH - 1) refs.current[i + 1]?.focus();
  };

  const onPaste = (e: ClipboardEvent<HTMLInputElement>) => {
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, LENGTH);
    if (!pasted) return;
    e.preventDefault();
    setDigits(Array.from({ length: LENGTH }, (_, i) => pasted[i] ?? ''));
    refs.current[Math.min(pasted.length, LENGTH - 1)]?.focus();
  };

  const verify = () => {
    if (digits.some((d) => !d)) {
      setError('Lengkapi 6 digit kode verifikasi.');
      return;
    }
    onVerified();
  };

  const resend = () => {
    setSeconds(RESEND_SECONDS);
    setDigits(Array(LENGTH).fill(''));
    refs.current[0]?.focus();
    toast.success('Kode verifikasi baru telah dikirim.');
  };

  const mm = String(Math.floor(seconds / 60)).padStart(2, '0');
  const ss = String(seconds % 60).padStart(2, '0');

  return (
    <div className="flex flex-col gap-5">
      <div className="flex gap-3 rounded-2xl border border-brand/15 bg-brand/5 p-4">
        <Icon icon="material-symbols:sms-outline" className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden="true" />
        <p className="text-sm leading-5 text-body">
          Kode OTP 6 digit telah dikirim ke <strong className="font-semibold text-ink">{destination}</strong>. Kode berlaku selama 5 menit.
        </p>
      </div>

      <fieldset className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <legend className="text-sm font-semibold text-ink">Masukkan Kode Verifikasi</legend>
          <span className="flex items-center gap-1 text-xs font-medium text-muted" aria-live="polite">
            <Icon icon="material-symbols:timer-outline" className="size-3.5" aria-hidden="true" />
            {mm}:{ss}
          </span>
        </div>
        <div className="grid grid-cols-6 gap-2 sm:gap-3">
          {digits.map((d, i) => (
            <input
              key={i}
              ref={(el) => {
                refs.current[i] = el;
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
              aria-invalid={Boolean(error)}
              className="h-14 w-full rounded-xl border border-line bg-white text-center text-xl font-bold text-ink outline-none transition focus:border-brand focus:ring-3 focus:ring-brand/15 aria-invalid:border-danger"
            />
          ))}
        </div>
        {error && (
          <p role="alert" className="text-xs font-medium text-danger">
            {error}
          </p>
        )}
        <p className="text-xs text-body">
          Tidak menerima kode?{' '}
          <button type="button" onClick={resend} disabled={seconds > 0} className="font-bold text-brand hover:underline disabled:cursor-not-allowed disabled:text-muted disabled:no-underline">
            Kirim Ulang Kode
          </button>
        </p>
      </fieldset>

      <div className="flex justify-end gap-3 border-t border-line/60 pt-4">
        <button type="button" onClick={onCancel} className="rounded-xl border border-line px-5 py-2.5 text-sm font-semibold text-ink hover:bg-surface-low">
          Batal
        </button>
        <button type="button" onClick={verify} className="flex items-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:brightness-110">
          Verifikasi &amp; Lanjut
          <Icon icon="material-symbols:arrow-forward" className="size-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
