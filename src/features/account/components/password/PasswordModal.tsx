import { useEffect, useRef, useState } from 'react';
import { Icon } from '@iconify/react';
import { cn } from '@/shared/utils/cn';
import { OtpStep } from '@/features/account/components/password/OtpStep';
import { NewPasswordStep } from '@/features/account/components/password/NewPasswordStep';

type Purpose = 'password' | 'profile';

interface PasswordModalProps {
  open: boolean;
  /**
   * `password`: OTP → kata sandi baru (Figma PasswordModalContainer).
   * `profile`: hanya OTP, untuk ganti sandi dari form profil admin (middleware `otp.verified`).
   */
  purpose: Purpose;
  /** Tujuan pengiriman OTP yang ditampilkan (sudah disamarkan). */
  destination: string;
  onClose: () => void;
  onSuccess: () => void;
}

const COPY = {
  password: { title: 'Ubah Kata Sandi', steps: ['Verifikasi OTP', 'Kata Sandi Baru'] },
  profile: { title: 'Verifikasi Keamanan', steps: ['Verifikasi OTP sebelum mengganti kata sandi'] },
} as const;

/** Shell <dialog>. Isi hanya di-mount saat terbuka → state langkah otomatis ter-reset saat ditutup. */
export function PasswordModal({ open, onClose, ...body }: PasswordModalProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      // showModal memfokuskan tombol pertama (X); arahkan ke kolom OTP pertama.
      dialog.querySelector<HTMLElement>('[data-autofocus]')?.focus();
    }
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      onClose={() => open && onClose()}
      aria-labelledby="password-modal-title"
      className="m-auto w-[500px] max-w-[calc(100%-2rem)] rounded-3xl border border-slate-200/90 bg-white p-0 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)] backdrop:bg-slate-900/50 backdrop:backdrop-blur-[2px] open:animate-[dialog-in_160ms_ease-out]"
    >
      {open && <ModalBody {...body} onClose={onClose} />}
    </dialog>
  );
}

function ModalBody({ purpose, destination, onClose, onSuccess }: Omit<PasswordModalProps, 'open'>) {
  const [step, setStep] = useState<0 | 1>(0);
  const copy = COPY[purpose];

  return (
    <div className="flex flex-col gap-5 p-6 sm:p-8">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-brand/10 text-brand">
            <Icon icon="material-symbols:shield-lock-outline" className="size-6" aria-hidden="true" />
          </span>
          <div>
            <h2 id="password-modal-title" className="text-lg font-bold text-ink">
              {copy.title}
            </h2>
            <p className="text-xs text-muted">
              {copy.steps.length > 1 ? `Langkah ${step + 1} dari ${copy.steps.length}: ${copy.steps[step]}` : copy.steps[0]}
            </p>
          </div>
        </div>
        <button type="button" onClick={onClose} aria-label="Tutup jendela" className="flex size-8 items-center justify-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-600">
          <Icon icon="material-symbols:close" className="size-4" aria-hidden="true" />
        </button>
      </div>

      {copy.steps.length > 1 && (
        <div className="grid grid-cols-2 gap-2" aria-hidden="true">
          {copy.steps.map((s, i) => (
            <span key={s} className={cn('h-1.5 rounded-full transition', i <= step ? 'bg-brand' : 'bg-surface-high')} />
          ))}
        </div>
      )}

      {step === 0 ? (
        <OtpStep
          destination={destination}
          onCancel={onClose}
          verifyLabel={purpose === 'profile' ? 'Verifikasi & Ganti Sandi' : undefined}
          onVerified={() => (purpose === 'profile' ? onSuccess() : setStep(1))}
        />
      ) : (
        <NewPasswordStep onBack={() => setStep(0)} onDone={onSuccess} onOtpExpired={() => setStep(0)} />
      )}
    </div>
  );
}
