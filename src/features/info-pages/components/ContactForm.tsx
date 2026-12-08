import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Icon } from '@iconify/react';
import { ResultDialog } from '@/shared/components/feedback/dialogs';
import { Dropdown } from '@/shared/components/ui/Dropdown';
import { cn } from '@/shared/utils/cn';
import { CONTACT_SOURCES, contactSchema, type ContactFormValues } from '@/features/info-pages/schemas/contact.schema';

const field =
  'w-full rounded-xl border border-teal-200/50 bg-white px-[17px] text-sm font-medium text-slate-700 shadow-xs outline-none placeholder:text-gray-400 focus:ring-3 focus:ring-teal-300/40 aria-invalid:border-red-300';

function ErrorText({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="pt-1 text-xs font-medium text-red-100" role="alert">
      {message}
    </p>
  );
}

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: '', email: '', phone: '', source: '', message: '' },
  });

  const onSubmit = handleSubmit(() => {
    setSent(true);
    reset();
  });

  return (
    <>
      <form onSubmit={onSubmit} className="flex flex-col gap-3.5" noValidate>
        <div>
          <label htmlFor="contact-name" className="sr-only">Nama Lengkap</label>
          <input id="contact-name" placeholder="Nama Lengkap *" autoComplete="name" aria-invalid={Boolean(errors.name)} className={cn(field, 'h-12')} {...register('name')} />
          <ErrorText message={errors.name?.message} />
        </div>
        <div>
          <label htmlFor="contact-email" className="sr-only">Email Aktif</label>
          <input id="contact-email" type="email" placeholder="Email Aktif *" autoComplete="email" aria-invalid={Boolean(errors.email)} className={cn(field, 'h-12')} {...register('email')} />
          <ErrorText message={errors.email?.message} />
        </div>
        <div>
          <label htmlFor="contact-phone" className="sr-only">No. Handphone / WhatsApp</label>
          <input id="contact-phone" type="tel" placeholder="No. Handphone / WhatsApp *" autoComplete="tel" aria-invalid={Boolean(errors.phone)} className={cn(field, 'h-12')} {...register('phone')} />
          <ErrorText message={errors.phone?.message} />
        </div>
        <div>
          <label htmlFor="contact-source" className="sr-only">Bagaimana Anda menemukan kami?</label>
          <Controller
            control={control}
            name="source"
            render={({ field: f }) => (
              <Dropdown
                id="contact-source"
                size="md"
                value={f.value ?? ''}
                options={[
                  { value: '', label: 'Bagaimana Anda menemukan kami?' },
                  ...CONTACT_SOURCES.map((s) => ({ value: s, label: s })),
                ]}
                onChange={f.onChange}
                onBlur={f.onBlur}
                className="border-teal-200/50 text-slate-700"
              />
            )}
          />
        </div>
        <div>
          <label htmlFor="contact-message" className="sr-only">Pesan</label>
          <textarea
            id="contact-message"
            rows={3}
            placeholder="Tuliskan pertanyaan seputar kamar kos, kendala sewa, atau konsultasi properti juragan... *"
            aria-invalid={Boolean(errors.message)}
            className={cn(field, 'resize-y py-4 leading-5')}
            {...register('message')}
          />
          <ErrorText message={errors.message?.message} />
        </div>
        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-1 flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-base font-bold tracking-[0.025em] text-teal-600 shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.1)] transition hover:bg-teal-50"
        >
          Kirim Pesan
          <Icon icon="material-symbols:arrow-forward" className="size-4" aria-hidden="true" />
        </button>
      </form>

      <ResultDialog
        open={sent}
        onClose={() => setSent(false)}
        variant="saved"
        title="Pesan berhasil dikirim!"
        description="Terima kasih telah menghubungi HuniYuk. Tim kami akan membalas melalui email atau WhatsApp dalam 1×24 jam."
      />
    </>
  );
}
