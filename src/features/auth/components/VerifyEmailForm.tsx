import { useEffect, useState, type FormEvent } from 'react';
import { useLocation } from 'react-router-dom';
import { Button } from '@/shared/components/ui/Button';
import { AuthLayout } from '@/features/auth/components/AuthLayout';
import { OtpInput } from '@/features/auth/components/OtpInput';

const LENGTH = 6;
const RESEND_SECONDS = 60;

/**
 * UI verifikasi OTP. Backend belum punya endpoint verifikasi/kirim ulang kode,
 * jadi submit belum memanggil API (lihat README).
 */
export function VerifyEmailForm() {
  const { state } = useLocation();
  const email = (state as { email?: string } | null)?.email;
  const [code, setCode] = useState<string[]>(() => Array<string>(LENGTH).fill(''));
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    if (cooldown <= 0) return undefined;
    const t = setTimeout(() => setCooldown((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  const complete = code.every(Boolean);
  const onSubmit = (e: FormEvent) => e.preventDefault();

  return (
    <AuthLayout showLegal={false} logoAlign="start">
      <form onSubmit={onSubmit} className="flex flex-col gap-5">
        <div className="flex flex-col gap-1">
          <h1 className="text-[26px] leading-8 font-bold text-[#3a3541]">Verifikasi E-mail</h1>
          <p className="text-sm text-[#89868d]">
            Kami mengirim 6 digit kode verifikasi ke{' '}
            {email ? <b className="text-[#3a3541]">{email}</b> : 'alamat e-mail Anda'}. Silakan masukkan di bawah ini
          </p>
        </div>

        <OtpInput value={code} onChange={setCode} />

        <div className="mt-2 flex flex-col gap-2.5">
          <Button type="submit" disabled={!complete} className="font-medium">
            Verifikasi
          </Button>
          <Button type="button" variant="outline" disabled={cooldown > 0} onClick={() => setCooldown(RESEND_SECONDS)} className="font-medium">
            {cooldown > 0 ? `Kirim ulang dalam ${cooldown} detik` : 'Kirim Ulang Kode'}
          </Button>
        </div>
      </form>
    </AuthLayout>
  );
}
