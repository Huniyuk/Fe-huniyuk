import { useState, type FormEvent } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Icon } from '@iconify/react';
import { toast } from 'sonner';
import { cn } from '@/shared/utils/cn';
import { PATHS } from '@/shared/config/paths';
import { ROLES } from '@/shared/types/role.type';
import { useAuthStore } from '@/shared/stores/auth.store';
import { formatRupiah } from '@/shared/utils/format-currency';
import { notifyApiError } from '@/shared/utils/error-handler';
import { ResultDialog } from '@/shared/components/feedback/dialogs';
import { addDaysIso, todayIso } from '@/shared/utils/date';
import { ChoiceGroup } from '@/features/kos-detail/components/booking/ChoiceGroup';
import { PaymentSummary } from '@/features/kos-detail/components/booking/PaymentSummary';
import { FieldBlock, bookingInputClass } from '@/features/kos-detail/components/booking/FieldBlock';
import { RENT_DURATIONS, bookingSchema, type BookingValues } from '@/features/kos-detail/schemas/booking.schema';
import { usePriceSimulation, useRentKos } from '@/features/kos-detail/hooks/useBooking';
import type { KosDetail } from '@/features/kos-detail/types/kos-detail.type';

interface BookingCardProps {
  kosId: string;
  pricing: KosDetail['pricing'];
  owner: KosDetail['owner'];
  kosName: string;
}

export function BookingCard({ kosId, pricing, owner, kosName }: BookingCardProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const user = useAuthStore((s) => s.user);
  const loggedIn = useAuthStore((s) => Boolean(s.token && s.user));
  const rent = useRentKos(kosId);
  const [submitted, setSubmitted] = useState(false);
  const [extraNames, setExtraNames] = useState<string[]>([]);

  const { register, handleSubmit, control, setValue, formState: { errors } } = useForm<BookingValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: { months: 1, checkIn: addDaysIso(todayIso(), 7), occupants: 1, name: user?.name ?? '' },
  });

  const months = useWatch({ control, name: 'months' });
  const occupants = useWatch({ control, name: 'occupants' });
  const simulation = usePriceSimulation(kosId, months, occupants);
  const durationLabel = RENT_DURATIONS.find((d) => d.months === months)?.label ?? `${months} Bulan`;
  const total = simulation.data?.total ?? pricing.monthly * months;

  const send = handleSubmit((v) => {
    const names = [v.name.trim(), ...Array.from({ length: Math.max(0, v.occupants - 1) }, (_, i) => extraNames[i]?.trim() || `Penghuni ${i + 2}`)];
    rent.mutate({ checkIn: v.checkIn, months: v.months, occupants: v.occupants, names }, { onSuccess: () => setSubmitted(true), onError: notifyApiError });
  });

  const submit = (e: FormEvent<HTMLFormElement>) => {
    if (!loggedIn) {
      e.preventDefault();
      toast.info('Masuk atau daftar akun penyewa dulu untuk mengajukan sewa.');
      navigate(PATHS.login, { state: { from: location.pathname } });
      return;
    }
    if (user?.role !== ROLES.USER) {
      e.preventDefault();
      toast.error('Pengajuan sewa hanya bisa dilakukan dengan akun penyewa.');
      return;
    }
    void send(e);
  };

  const surveyMessage = owner && encodeURIComponent(`Halo ${owner.name}, saya ingin menjadwalkan survei kamar di ${kosName}.`);
  const original = pricing.original ?? 0;
  const hasDiscount = original > pricing.monthly;

  return (
    <aside id="pengajuan-sewa" aria-label="Pengajuan sewa" className="scroll-mt-20 rounded-2xl bg-white p-5 shadow-[0_10px_30px_-12px_rgba(19,27,46,0.18)] sm:p-6 lg:sticky lg:top-24">
      <form onSubmit={submit} noValidate className="flex flex-col gap-4">
        <div className="flex flex-col gap-1 border-b border-slate-200/70 pb-4">
          <p className="flex items-center justify-between gap-2 text-2xs text-body">
            Harga Sewa Kamar
            {pricing.promoLabel && <span className="rounded-full bg-teal-50 px-2 py-0.5 text-2xs font-semibold text-brand-green">{pricing.promoLabel}</span>}
          </p>
          <p className="flex items-baseline gap-2">
            <span className="text-[32px] leading-10 font-extrabold tracking-[-0.02em] text-brand">{formatRupiah(pricing.monthly)}</span>
            <span className="text-sm text-body">/ bulan</span>
          </p>
          {hasDiscount && (
            <p className="flex gap-2 text-2xs">
              <s className="text-muted">{formatRupiah(original)}</s>
              <span className="font-semibold text-brand-green">Hemat {formatRupiah(original - pricing.monthly)}</span>
            </p>
          )}
        </div>

        <FieldBlock label="Pilih Durasi Sewa">
          <ChoiceGroup label="Durasi sewa" value={months} onChange={(v) => setValue('months', v)} choices={RENT_DURATIONS.map((d) => ({ value: d.months, label: d.label }))} />
        </FieldBlock>

        <FieldBlock id="check-in" label="Mulai Tanggal Check-in" error={errors.checkIn?.message}>
          <div className="relative">
            <Icon icon="material-symbols:calendar-today-outline" className="pointer-events-none absolute top-1/2 left-3 z-10 size-5 -translate-y-1/2 text-brand" aria-hidden="true" />
            <input
              id="check-in"
              type="date"
              min={todayIso()}
              aria-invalid={Boolean(errors.checkIn)}
              className={cn(
                bookingInputClass,
                'relative h-11 pl-10 [color-scheme:light] [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:inset-0 [&::-webkit-calendar-picker-indicator]:size-auto [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-0',
              )}
              {...register('checkIn')}
            />
          </div>
        </FieldBlock>

        <FieldBlock label="Jumlah Penghuni Kamar" aside={<span className="text-2xs text-muted">Maks. {pricing.maxOccupants} orang</span>}>
          <ChoiceGroup
            label="Jumlah penghuni"
            size="md"
            value={occupants}
            onChange={(v) => setValue('occupants', v)}
            choices={Array.from({ length: pricing.maxOccupants }, (_, i) => ({ value: i + 1, label: `${i + 1} Orang` }))}
          />
        </FieldBlock>

        <FieldBlock id="tenant-name" label="Nama Calon Penyewa (sesuai KTP)" labelTone="text-2xs text-body" error={errors.name?.message}>
          <input id="tenant-name" autoComplete="name" aria-invalid={Boolean(errors.name)} className={bookingInputClass} {...register('name')} />
        </FieldBlock>

        {occupants > 1 &&
          Array.from({ length: occupants - 1 }, (_, i) => (
            <FieldBlock key={i} id={`tenant-name-${i + 2}`} label={`Nama Penghuni ${i + 2} (Opsional)`} labelTone="text-2xs text-body">
              <input
                id={`tenant-name-${i + 2}`}
                value={extraNames[i] ?? ''}
                onChange={(e) => setExtraNames((prev) => {
                  const next = [...prev];
                  next[i] = e.target.value;
                  return next;
                })}
                placeholder={`Nama penghuni ke-${i + 2}`}
                className={bookingInputClass}
              />
            </FieldBlock>
          ))}

        <PaymentSummary durationLabel={durationLabel} simulation={simulation.data ?? null} fallbackRent={pricing.monthly * months} loading={simulation.isFetching} />

        <p className="flex items-start gap-2 rounded-xl bg-surface-low px-3 py-2.5 text-2xs leading-relaxed text-body">
          <Icon icon="material-symbols:info-outline" className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
          Unit atau nomor kamar akan ditetapkan oleh pemilik kos saat menyetujui pengajuan sewa Anda.
        </p>

        <div className="flex flex-col gap-2">
          <button type="submit" disabled={rent.isPending} className="flex h-12 items-center justify-center gap-2 rounded-xl bg-brand text-sm font-bold text-white shadow-[0_8px_16px_-6px_rgba(0,104,95,0.55)] transition hover:brightness-110 disabled:opacity-60">
            <Icon icon="material-symbols:bolt-outline" className="size-5" aria-hidden="true" />
            {rent.isPending ? 'Mengirim pengajuan…' : 'Ajukan Sewa / Pesan Sekarang'}
          </button>
          {owner && (
            <a
              href={`https://wa.me/${owner.whatsapp}?text=${surveyMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-11 items-center justify-center gap-2 rounded-xl border border-slate-300 text-xs font-semibold text-ink transition hover:bg-surface-low"
            >
              <Icon icon="material-symbols:calendar-month-outline" className="size-4 text-brand" aria-hidden="true" />
              Jadwalkan Survei Kamar Langsung
            </a>
          )}
        </div>
      </form>

      <ResultDialog
        open={submitted}
        onClose={() => setSubmitted(false)}
        variant="booking"
        title="Pengajuan sewa terkirim!"
        description={`Pemilik kos akan meninjau pengajuan Anda. Setelah disetujui, tagihan ${formatRupiah(total)} terbit di menu Tagihan & Pembayaran.`}
      />
    </aside>
  );
}
