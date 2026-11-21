import { useState, type ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Icon } from '@iconify/react';
import { toast } from 'sonner';
import { cn } from '@/shared/utils/cn';
import { PATHS } from '@/shared/config/paths';
import { useAuthStore } from '@/shared/stores/auth.store';
import { formatRupiah } from '@/shared/utils/format-currency';
import { ResultDialog } from '@/shared/components/feedback/dialogs';
import { ChoiceGroup } from '@/features/kos-detail/components/booking/ChoiceGroup';
import { PaymentSummary } from '@/features/kos-detail/components/booking/PaymentSummary';
import { RENT_DURATIONS } from '@/features/kos-detail/data/kos-detail.mock';
import { bookingSchema, todayIso, type BookingValues } from '@/features/kos-detail/schemas/booking.schema';
import { addDaysIso, calcFirstPayment } from '@/features/kos-detail/utils/booking-price';
import type { KosDetail } from '@/features/kos-detail/types/kos-detail.type';

const inputClass =
  'h-10 w-full rounded-lg bg-surface-low px-3 text-sm text-ink outline-none placeholder:text-subtle focus:ring-2 focus:ring-brand/30 aria-invalid:ring-2 aria-invalid:ring-danger/40';
const labelClass = 'text-2xs font-semibold text-ink';

interface FieldBlockProps {
  id?: string;
  label: string;
  error?: string;
  children: ReactNode;
  labelTone?: string;
  /** Teks kecil di kanan label. */
  aside?: ReactNode;
}

function FieldBlock({ id, label, error, children, labelTone = labelClass, aside }: FieldBlockProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between gap-2">
        {id ? <label htmlFor={id} className={labelTone}>{label}</label> : <p className={labelTone}>{label}</p>}
        {aside}
      </div>
      {children}
      {error && <p role="alert" className="text-2xs text-danger">{error}</p>}
    </div>
  );
}

interface BookingCardProps {
  pricing: KosDetail['pricing'];
  owner: KosDetail['owner'];
  kosName: string;
}

/** Panel harga & pengajuan sewa (sticky di desktop). */
export function BookingCard({ pricing, owner, kosName }: BookingCardProps) {
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.user);
  const loggedIn = useAuthStore((s) => Boolean(s.token && s.user));
  const [submitted, setSubmitted] = useState(false);

  const { register, handleSubmit, control, setValue, formState: { errors, isSubmitting } } = useForm<BookingValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      months: 1,
      checkIn: addDaysIso(todayIso(), 7),
      occupants: 1,
      name: user?.name ?? '',
      whatsapp: user?.phone ?? '',
    },
  });

  const months = useWatch({ control, name: 'months' });
  const occupants = useWatch({ control, name: 'occupants' });
  const duration = RENT_DURATIONS.find((d) => d.months === months) ?? RENT_DURATIONS[0];
  const payment = calcFirstPayment(pricing.monthly, pricing.deposit, duration);

  // TODO: hubungkan ke endpoint pengajuan sewa saat backend tersedia (belum ada di routes/api.php).
  const submit = handleSubmit(() => {
    if (!loggedIn) {
      toast.info('Masuk atau daftar akun penyewa dulu untuk mengajukan sewa.');
      navigate(PATHS.login);
      return;
    }
    setSubmitted(true);
  });

  const surveyMessage = encodeURIComponent(`Halo ${owner.name}, saya ingin menjadwalkan survei kamar di ${kosName}.`);

  return (
    <aside id="pengajuan-sewa" aria-label="Pengajuan sewa" className="scroll-mt-20 rounded-2xl bg-white p-5 shadow-[0_10px_30px_-12px_rgba(19,27,46,0.18)] sm:p-6 lg:sticky lg:top-24">
      <form onSubmit={submit} noValidate className="flex flex-col gap-4">
        <div className="flex flex-col gap-1 border-b border-slate-200/70 pb-4">
          <p className="flex items-center justify-between gap-2 text-2xs text-body">
            Harga Sewa Kamar
            <span className="rounded-full bg-teal-50 px-2 py-0.5 text-2xs font-semibold text-brand-green">{pricing.promoLabel}</span>
          </p>
          <p className="flex items-baseline gap-2">
            <span className="text-[32px] leading-10 font-extrabold tracking-[-0.02em] text-brand">{formatRupiah(pricing.monthly)}</span>
            <span className="text-sm text-body">/ bulan</span>
          </p>
          <p className="flex gap-2 text-2xs">
            <s className="text-muted">{formatRupiah(pricing.original)}</s>
            <span className="font-semibold text-brand-green">Hemat {formatRupiah(pricing.original - pricing.monthly)}</span>
          </p>
        </div>

        <FieldBlock label="Pilih Durasi Sewa" aside={<span className="text-2xs font-semibold text-brand-green">Makin lama makin hemat</span>}>
          <ChoiceGroup
            label="Durasi sewa"
            value={months}
            onChange={(v) => setValue('months', v)}
            choices={RENT_DURATIONS.map((d) => ({ value: d.months, label: d.label, extra: d.discount ? `(-${d.discount * 100}%)` : undefined }))}
          />
        </FieldBlock>

        <FieldBlock id="check-in" label="Mulai Tanggal Check-in" error={errors.checkIn?.message}>
          <div className="relative">
            <Icon icon="material-symbols:calendar-today-outline" className="pointer-events-none absolute top-1/2 left-3 z-10 size-5 -translate-y-1/2 text-brand" aria-hidden="true" />
            {/* Ikon bawaan picker dibuat transparan menutupi seluruh input → klik di mana saja membuka kalender (Chromium). */}
            <input
              id="check-in"
              type="date"
              min={todayIso()}
              aria-invalid={Boolean(errors.checkIn)}
              className={cn(
                inputClass,
                'relative h-11 pl-10 [color-scheme:light] [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:inset-0 [&::-webkit-calendar-picker-indicator]:size-auto [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-0',
              )}
              {...register('checkIn')}
            />
          </div>
        </FieldBlock>

        <FieldBlock label="Jumlah Penghuni Kamar">
          <ChoiceGroup
            label="Jumlah penghuni"
            size="md"
            value={occupants}
            onChange={(v) => setValue('occupants', v)}
            choices={Array.from({ length: pricing.maxOccupants }, (_, i) => ({ value: i + 1, label: `${i + 1} Orang` }))}
          />
        </FieldBlock>

        <div className="flex flex-col gap-3 border-t border-slate-200/70 pt-4">
          <FieldBlock id="tenant-name" label="Nama Calon Penyewa" labelTone="text-2xs text-body" error={errors.name?.message}>
            <input id="tenant-name" autoComplete="name" placeholder="Putri Amelia" aria-invalid={Boolean(errors.name)} className={inputClass} {...register('name')} />
          </FieldBlock>
          <FieldBlock id="tenant-wa" label="Nomor WhatsApp Aktif" labelTone="text-2xs text-body" error={errors.whatsapp?.message}>
            <input id="tenant-wa" type="tel" autoComplete="tel" placeholder="+62 812-8976-5432" aria-invalid={Boolean(errors.whatsapp)} className={inputClass} {...register('whatsapp')} />
          </FieldBlock>
        </div>

        <PaymentSummary months={duration.months} {...payment} />

        <div className="flex flex-col gap-2">
          <button type="submit" disabled={isSubmitting} className="flex h-12 items-center justify-center gap-2 rounded-xl bg-brand text-sm font-bold text-white shadow-[0_8px_16px_-6px_rgba(0,104,95,0.55)] transition hover:brightness-110 disabled:opacity-60">
            <Icon icon="material-symbols:bolt-outline" className="size-5" aria-hidden="true" />
            Ajukan Sewa / Pesan Sekarang
          </button>
          <a
            href={`https://wa.me/${owner.whatsapp}?text=${surveyMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-11 items-center justify-center gap-2 rounded-xl border border-slate-300 text-xs font-semibold text-ink transition hover:bg-surface-low"
          >
            <Icon icon="material-symbols:calendar-month-outline" className="size-4 text-brand" aria-hidden="true" />
            Jadwalkan Survei Kamar Langsung
          </a>
        </div>

        <ul className="flex flex-col gap-2 border-t border-slate-200/70 pt-4 text-2xs">
          <li className="flex items-start gap-2 text-brand-green">
            <Icon icon="material-symbols:verified-user-outline" className="size-3.5 shrink-0" aria-hidden="true" />
            Jaminan Uang Kembali jika kamar tidak sesuai foto
          </li>
          <li className="flex items-start gap-2 text-body">
            <Icon icon="material-symbols:lock-outline" className="size-3.5 shrink-0 text-brand" aria-hidden="true" />
            Pembayaran aman via Rekening Bersama KosPedia Escrow
          </li>
        </ul>
      </form>

      <ResultDialog
        open={submitted}
        onClose={() => setSubmitted(false)}
        variant="saved"
        title="Pengajuan sewa terkirim!"
        description={`Pemilik kos akan menghubungi WhatsApp Anda untuk konfirmasi. Total tagihan awal ${formatRupiah(payment.total)}.`}
      />
    </aside>
  );
}
