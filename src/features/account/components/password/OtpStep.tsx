import { useEffect, useRef, useState } from 'react';
import { Icon } from '@iconify/react';
import { toast } from 'sonner';
import { getErrorMessage, getValidationErrors, notifyApiError } from '@/shared/utils/error-handler';
import { useSendSecurityOtp, useVerifySecurityOtp } from '@/features/account/hooks/useAccountMutations';
import { isTooManyRequests, otpCooldown, retryAfterSeconds } from '@/features/account/utils/otp-cooldown';
import { OtpNotice, type OtpNoticeState } from '@/features/account/components/password/OtpNotice';
import { OtpDigits } from '@/features/account/components/password/OtpDigits';

const LENGTH = 6;
const emptyDigits = () => Array<string>(LENGTH).fill('');

interface OtpStepProps {
  destination: string;
  onCancel: () => void;
  onVerified: () => void;
  verifyLabel?: string;
}

export function OtpStep({ destination, onCancel, onVerified, verifyLabel = 'Verifikasi & Lanjut' }: OtpStepProps) {
  const [digits, setDigits] = useState<string[]>(emptyDigits);
  const [seconds, setSeconds] = useState(() => otpCooldown.remaining());
  const [notice, setNotice] = useState<OtpNoticeState>(() => (otpCooldown.remaining() > 0 ? { kind: 'reused' } : { kind: 'sending' }));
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
          setSeconds(otpCooldown.start(retryAfterSeconds(err)));
          setNotice({ kind: 'throttled' });
          return;
        }
        setNotice({ kind: 'error' });
        notifyApiError(err);
      },
    });
  };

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
    setDigits(emptyDigits());
    setError(null);
    refs.current[0]?.focus();
    sendOtp((message) => toast.success(message ?? 'Kode verifikasi baru telah dikirim.'));
  };

  const mm = String(Math.floor(seconds / 60)).padStart(2, '0');
  const ss = String(seconds % 60).padStart(2, '0');

  return (
    <div className="flex flex-col gap-5">
      <OtpNotice notice={notice} destination={destination} />

      <fieldset className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <legend className="text-sm font-semibold text-ink">Masukkan Kode Verifikasi</legend>
          <span className="flex items-center gap-1 text-xs font-medium text-muted">
            <Icon icon="material-symbols:timer-outline" className="size-3.5" aria-hidden="true" />
            {mm}:{ss}
          </span>
        </div>
        <OtpDigits
          digits={digits}
          inputsRef={refs}
          invalid={Boolean(error)}
          onDigitsChange={(next) => {
            setError(null);
            setDigits(next);
          }}
        />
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
