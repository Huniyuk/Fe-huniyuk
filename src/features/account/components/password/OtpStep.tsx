import { useEffect, useRef, useState, type ClipboardEvent, type KeyboardEvent } from 'react';
import { Icon } from '@iconify/react';
import { toast } from 'sonner';
import { getErrorMessage, getValidationErrors, notifyApiError } from '@/shared/utils/error-handler';
import { useSendSecurityOtp, useVerifySecurityOtp } from '@/features/account/hooks/useAccountMutations';
import { isTooManyRequests, otpCooldown, retryAfterSeconds } from '@/features/account/utils/otp-cooldown';

const LENGTH = 6;

type Notice = { kind: 'sending' } | { kind: 'sent'; text: string | null } | { kind: 'reused' } | { kind: 'throttled' } | { kind: 'error' };

interface OtpStepProps {
  destination: string;
  onCancel: () => void;
  onVerified: () => void;
  verifyLabel?: string;
}

/** Langkah OTP keamanan: POST /auth/otp/send saat dibuka, lalu POST /auth/otp/verify. */
export function OtpStep({ destination, onCancel, onVerified, verifyLabel = 'Verifikasi & Lanjut' }: OtpStepProps) {
  const [digits, setDigits] = useState<string[]>(() => Array<string>(LENGTH).fill(''));
  // Kode masih "hangat" (dikirim < 60 dtk lalu) → pakai kode itu, jangan minta baru.
  const [seconds, setSeconds] = useState(() => otpCooldown.remaining());
  const [notice, setNotice] = useState<Notice>(() => (otpCooldown.remaining() > 0 ? { kind: 'reused' } : { kind: 'sending' }));
  const [error, setError] = useState<string | null>(null);
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  const sentOnce = useRef(false);
  const send = useSendSecurityOtp();
  const verify = useVerifySecurityOtp();

  const sendOtp = (onSent?: (message: string | null) => void) => {
    setNotice({ kind: 'sending' });
    send.mutate(undefined, {
      onSuccess: (res) => {
        setSeconds(otpCooldown.start());
        setNotice({ kind: 'sent', text: res.message ?? null });
        onSent?.(res.message ?? null);
      },
      onError: (err) => {
        if (isTooManyRequests(err)) {
          // Dibatasi backend: kode sebelumnya biasanya masih berlaku, tunggu sebelum kirim ulang.
          setSeconds(otpCooldown.start(retryAfterSeconds(err)));
          setNotice({ kind: 'throttled' });
          return;
        }
        setNotice({ kind: 'error' });
        notifyApiError(err);
      },
    });
  };

  // Kirim OTP sekali saat langkah ini muncul — kecuali masih dalam jeda kirim ulang.
  useEffect(() => {
    if (sentOnce.current || otpCooldown.remaining() > 0) return;
    sentOnce.current = true;
    sendOtp();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (seconds <= 0) return undefined;
    const t = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [seconds]);

  const onChange = (i: number, raw: string) => {
    const v = raw.replace(/\D/g, '').slice(-1);
    setError(null);
    setDigits((d) => d.map((x, j) => (j === i ? v : x)));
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

  const submit = () => {
    const otp = digits.join('');
    if (otp.length < LENGTH) {
      setError('Lengkapi 6 digit kode verifikasi.');
      return;
    }
    verify.mutate(otp, {
      onSuccess: onVerified,
      onError: (err) => {
        const fields = getValidationErrors(err);
        if (fields) setError(fields.otp?.[0] ?? getErrorMessage(err));
        else notifyApiError(err);
      },
    });
  };

  const resend = () => {
    setDigits(Array<string>(LENGTH).fill(''));
    setError(null);
    refs.current[0]?.focus();
    sendOtp((message) => toast.success(message ?? 'Kode verifikasi baru telah dikirim.'));
  };

  const noticeText = {
    sending: 'Mengirim kode verifikasi…',
    sent:
      notice.kind === 'sent' && notice.text ? (
        notice.text
      ) : (
        <>
          Kode OTP 6 digit telah dikirim ke <strong className="font-semibold text-ink">{destination}</strong>.
        </>
      ),
    reused: (
      <>
        Kode OTP sudah dikirim ke <strong className="font-semibold text-ink">{destination}</strong> beberapa saat lalu. Masukkan kode tersebut.
      </>
    ),
    throttled: 'Terlalu sering meminta kode. Gunakan kode OTP terakhir di email Anda, atau kirim ulang setelah hitungan mundur selesai.',
    error: 'Kode belum terkirim. Tekan "Kirim Ulang Kode" untuk mencoba lagi.',
  }[notice.kind];

  const mm = String(Math.floor(seconds / 60)).padStart(2, '0');
  const ss = String(seconds % 60).padStart(2, '0');

  return (
    <div className="flex flex-col gap-5">
      <div
        className={`flex gap-3 rounded-2xl border p-4 ${notice.kind === 'throttled' || notice.kind === 'error' ? 'border-amber-300 bg-amber-50' : 'border-brand/15 bg-brand/5'}`}
        aria-live="polite"
      >
        <Icon
          icon={notice.kind === 'sending' ? 'material-symbols:progress-activity' : notice.kind === 'throttled' ? 'material-symbols:hourglass-top' : 'material-symbols:sms-outline'}
          className={`mt-0.5 size-5 shrink-0 ${notice.kind === 'throttled' || notice.kind === 'error' ? 'text-amber-700' : 'text-brand'} ${notice.kind === 'sending' ? 'animate-spin' : ''}`}
          aria-hidden="true"
        />
        <p className="text-sm leading-5 text-body">{noticeText}</p>
      </div>

      <fieldset className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <legend className="text-sm font-semibold text-ink">Masukkan Kode Verifikasi</legend>
          <span className="flex items-center gap-1 text-xs font-medium text-muted">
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
          <button
            type="button"
            onClick={resend}
            disabled={seconds > 0 || send.isPending}
            className="font-bold text-brand hover:underline disabled:cursor-not-allowed disabled:text-muted disabled:no-underline"
          >
            Kirim Ulang Kode
          </button>
        </p>
      </fieldset>

      <div className="flex justify-end gap-3 border-t border-line/60 pt-4">
        <button type="button" onClick={onCancel} className="rounded-xl border border-line px-5 py-2.5 text-sm font-semibold text-ink hover:bg-surface-low">
          Batal
        </button>
        <button
          type="button"
          onClick={submit}
          disabled={verify.isPending}
          className="flex items-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:brightness-110 disabled:opacity-60"
        >
          {verify.isPending ? 'Memverifikasi…' : verifyLabel}
          <Icon icon="material-symbols:arrow-forward" className="size-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
