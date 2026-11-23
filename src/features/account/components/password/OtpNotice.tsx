import { Icon } from '@iconify/react';
import { cn } from '@/shared/utils/cn';

export type OtpNoticeState = { kind: 'sending' } | { kind: 'sent'; text: string | null } | { kind: 'reused' } | { kind: 'throttled' } | { kind: 'error' };

export function OtpNotice({ notice, destination }: { notice: OtpNoticeState; destination: string }) {
  const warn = notice.kind === 'throttled' || notice.kind === 'error';
  const target = <strong className="font-semibold text-ink">{destination}</strong>;

  const text = {
    sending: 'Mengirim kode verifikasi…',
    sent: notice.kind === 'sent' && notice.text ? notice.text : <>Kode OTP 6 digit telah dikirim ke {target}.</>,
    reused: <>Kode OTP sudah dikirim ke {target} beberapa saat lalu. Masukkan kode tersebut.</>,
    throttled: 'Terlalu sering meminta kode. Gunakan kode OTP terakhir di email Anda, atau kirim ulang setelah hitungan mundur selesai.',
    error: 'Kode belum terkirim. Tekan "Kirim Ulang Kode" untuk mencoba lagi.',
  }[notice.kind];

  const icon =
    notice.kind === 'sending' ? 'material-symbols:progress-activity' : notice.kind === 'throttled' ? 'material-symbols:hourglass-top' : 'material-symbols:sms-outline';

  return (
    <div className={cn('flex gap-3 rounded-2xl border p-4', warn ? 'border-amber-300 bg-amber-50' : 'border-brand/15 bg-brand/5')} aria-live="polite">
      <Icon
        icon={icon}
        className={cn('mt-0.5 size-5 shrink-0', warn ? 'text-amber-700' : 'text-brand', notice.kind === 'sending' && 'animate-spin')}
        aria-hidden="true"
      />
      <p className="text-sm leading-5 text-body">{text}</p>
    </div>
  );
}
