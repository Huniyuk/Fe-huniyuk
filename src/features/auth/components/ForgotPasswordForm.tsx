import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { PATHS } from '@/shared/config/paths';
import { AuthLayout } from '@/features/auth/components/AuthLayout';
import { ForgotEmailStep } from '@/features/auth/components/forgot/ForgotEmailStep';
import { ForgotOtpStep } from '@/features/auth/components/forgot/ForgotOtpStep';
import { ForgotResetStep } from '@/features/auth/components/forgot/ForgotResetStep';

type Step = { name: 'email' } | { name: 'otp'; email: string } | { name: 'reset'; email: string; otp: string };

const COPY = {
  email: { title: 'Lupa Kata Sandi?', desc: 'Masukkan email akun Anda. Kami akan mengirim 6 digit kode verifikasi untuk mengatur ulang kata sandi.' },
  otp: { title: 'Verifikasi E-mail', desc: '' },
  reset: { title: 'Buat Kata Sandi Baru', desc: 'Kode terverifikasi. Buat kata sandi baru minimal 8 karakter untuk akun Anda.' },
} as const;

/** Alur lupa kata sandi: email → OTP → sandi baru (POST /auth/forgot-password, /verify-reset-otp, /reset-password). */
export function ForgotPasswordForm() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const initialEmail = (state as { email?: string } | null)?.email ?? '';
  const [step, setStep] = useState<Step>({ name: 'email' });
  const copy = COPY[step.name];

  return (
    <AuthLayout showLegal={false} logoAlign="start">
      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-1">
          <h1 className="text-[26px] leading-8 font-bold text-[#3a3541]">{copy.title}</h1>
          <p className="text-sm text-[#89868d]">
            {step.name === 'otp' ? (
              <>
                Kami mengirim 6 digit kode verifikasi ke <b className="text-[#3a3541]">{step.email}</b>. Silakan masukkan di bawah ini
              </>
            ) : (
              copy.desc
            )}
          </p>
        </div>

        {step.name === 'email' && <ForgotEmailStep defaultEmail={initialEmail} onSent={(email) => setStep({ name: 'otp', email })} />}
        {step.name === 'otp' && <ForgotOtpStep email={step.email} onVerified={(otp) => setStep({ name: 'reset', email: step.email, otp })} />}
        {step.name === 'reset' && (
          <ForgotResetStep
            email={step.email}
            otp={step.otp}
            onOtpInvalid={() => setStep({ name: 'otp', email: step.email })}
            onDone={() => navigate(PATHS.login, { replace: true, state: { email: step.email, passwordReset: true } })}
          />
        )}

        <div className="flex items-center justify-between text-xs font-semibold">
          {step.name === 'otp' ? (
            <button type="button" onClick={() => setStep({ name: 'email' })} className="text-slate-500 hover:text-teal-700">
              Ganti email
            </button>
          ) : (
            <span />
          )}
          <Link to={PATHS.login} className="flex items-center gap-1 text-teal-700 hover:underline">
            <Icon icon="material-symbols:arrow-back" className="size-4" aria-hidden="true" />
            Kembali ke halaman masuk
          </Link>
        </div>
      </div>
    </AuthLayout>
  );
}
