import { useEffect, useState, type FormEvent } from 'react';
import { toast } from 'sonner';
import { Button } from '@/shared/components/ui/Button';
import { getErrorMessage, getValidationErrors, notifyApiError } from '@/shared/utils/error-handler';
import { OtpInput } from '@/features/auth/components/OtpInput';
import { useForgotPassword, useVerifyResetOtp } from '@/features/auth/hooks/usePasswordReset';

const LENGTH = 6;
const RESEND_SECONDS = 60;

interface ForgotOtpStepProps {
  email: string;
  onVerified: (otp: string) => void;
}

export function ForgotOtpStep({ email, onVerified }: ForgotOtpStepProps) {
  const [code, setCode] = useState<string[]>(() => Array<string>(LENGTH).fill(''));
  const [cooldown, setCooldown] = useState(RESEND_SECONDS);
  const [error, setError] = useState<string | null>(null);
  const verify = useVerifyResetOtp();
  const resend = useForgotPassword();

  useEffect(() => {
    if (cooldown <= 0) return undefined;
    const t = setTimeout(() => setCooldown((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  const otp = code.join('');
  const complete = otp.length === LENGTH;

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!complete) return;
    verify.mutate(
      { email, otp },
      {
        onSuccess: () => onVerified(otp),
        onError: (err) => {
          const fields = getValidationErrors(err);
          if (fields) setError(fields.otp?.[0] ?? fields.email?.[0] ?? getErrorMessage(err));
          else notifyApiError(err);
        },
      },
    );
  };

  const onResend = () =>
    resend.mutate(email, {
      onSuccess: () => {
        setCooldown(RESEND_SECONDS);
        setCode(Array<string>(LENGTH).fill(''));
        setError(null);
        toast.success('Kode verifikasi baru telah dikirim.');
      },
      onError: notifyApiError,
    });

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-5" noValidate>
      <OtpInput
        value={code}
        onChange={(v) => {
          setCode(v);
          setError(null);
        }}
      />
      {error && (
        <p role="alert" className="-mt-2 text-xs font-medium text-red-600">
          {error}
        </p>
      )}
      <div className="flex flex-col gap-2.5">
        <Button type="submit" disabled={!complete || verify.isPending} className="font-medium">
          {verify.isPending ? 'Memverifikasi…' : 'Verifikasi'}
        </Button>
        <Button type="button" variant="outline" disabled={cooldown > 0 || resend.isPending} onClick={onResend} className="font-medium">
          {cooldown > 0 ? `Kirim ulang dalam ${cooldown} detik` : resend.isPending ? 'Mengirim…' : 'Kirim Ulang Kode'}
        </Button>
      </div>
    </form>
  );
}
