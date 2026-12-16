import { FormProvider } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { AppShell } from '@/features/account';
import { Breadcrumb } from '@/shared/components/layout/Breadcrumb';
import { WelcomeBanner } from '@/shared/components/layout/WelcomeBanner';
import { ResultDialog } from '@/shared/components/feedback/dialogs';
import { MotionGroup } from '@/shared/components/motion/MotionGroup';
import { PATHS } from '@/shared/config/paths';
import { usePropertyForm } from '@/features/owner-property/hooks/usePropertyForm';
import { OwnerIdentitySection } from '@/features/owner-property/components/OwnerIdentitySection';
import { PropertyDetailSection } from '@/features/owner-property/components/PropertyDetailSection';
import { PropertyPricingSection } from '@/features/owner-property/components/PropertyPricingSection';
import { PropertyDocumentSection } from '@/features/owner-property/components/PropertyDocumentSection';
import { PropertySidebar } from '@/features/owner-property/components/PropertySidebar';

export function PropertyFormView() {
  const navigate = useNavigate();
  const { form, user, submit, saveDraft, pending, submitted, closeResult } = usePropertyForm();
  const agreeError = form.formState.errors.setuju?.message;

  return (
    <AppShell>
      <div className="mx-auto flex max-w-[1280px] flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <div className="flex flex-col gap-3">
          <Breadcrumb items={[{ label: 'Dashboard', to: PATHS.owner }, { label: 'Properti Saya', to: PATHS.ownerRooms }, { label: 'Registrasi Kos Mitra Baru' }]} />
          <WelcomeBanner
            eyebrow={
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-mint-bright px-2.5 py-0.5 text-2xs font-bold tracking-label text-on-mint-bright uppercase">
                  MITRA PRIORITAS
                </span>
                <span className="flex items-center gap-1 text-2xs font-semibold text-white/90">
                  <span className="size-1.5 rounded-full bg-mint-bright" aria-hidden="true" />
                  Sesi Pendaftaran Aktif
                </span>
              </div>
            }
            title="Registrasi Properti Kos Mitra Baru"
            description="Daftarkan properti kos Anda untuk diverifikasi oleh tim kurasi HuniYuk agar dapat segera tayang dan dipesan calon penyewa terverifikasi."
            actions={
              <span className="inline-flex items-center gap-1.5 rounded-xl bg-mint-bright/90 px-4 py-2 text-xs font-bold text-[#00413C] shadow-xs">
                <Icon icon="material-symbols:verified-outline" className="size-4" aria-hidden="true" />
                100% Bebas Biaya Pendaftaran
              </span>
            }
          />
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
          <FormProvider {...form}>
            <form onSubmit={submit} noValidate className="flex flex-col gap-6">
              <MotionGroup className="flex flex-col gap-6">
                <OwnerIdentitySection user={user} />
                <PropertyDetailSection />
                <PropertyPricingSection />
                <PropertyDocumentSection />
              </MotionGroup>

              <div className="flex flex-col gap-4 rounded-2xl bg-white p-5 shadow-xs sm:p-6">
                <label className="flex items-start gap-3 text-xs text-body">
                  <input type="checkbox" {...form.register('setuju')} aria-invalid={agreeError ? true : undefined} className="mt-0.5 size-4 shrink-0 accent-teal-600" />
                  <span>
                    Dengan menekan tombol Ajukan Pendaftaran & Verifikasi Properti, Anda menyetujui <b className="text-brand">Syarat & Ketentuan Kemitraan HuniYuk</b>, Kebijakan Perlindungan Privasi Data, serta menjamin secara sah keaslian seluruh data
                    kepemilikan yang dilampirkan.
                  </span>
                </label>
                {agreeError && <p className="text-2xs text-danger">{agreeError}</p>}
                <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                  <button type="button" onClick={saveDraft} className="rounded-xl border border-line bg-white px-5 py-3 text-sm font-semibold text-ink transition hover:bg-surface-low">
                    Simpan Sebagai Draft
                  </button>
                  <button type="submit" disabled={pending} className="flex items-center justify-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white transition hover:brightness-110 disabled:opacity-60">
                    <Icon icon="material-symbols:send-outline" className="size-5" aria-hidden="true" />
                    {pending ? 'Mengirim…' : 'Ajukan Pendaftaran & Verifikasi Properti'}
                  </button>
                </div>
              </div>
            </form>
          </FormProvider>
          <PropertySidebar />
        </div>
      </div>

      {submitted && (
        <ResultDialog
          open
          onClose={closeResult}
          variant="saved"
          title="Pendaftaran Terkirim!"
          description={`${submitted} masuk antrean kurasi. Tim kurator akan meninjau dalam 1x24 jam kerja.`}
          actionLabel="Kembali ke Dashboard"
          onAction={() => navigate(PATHS.owner)}
        />
      )}
    </AppShell>
  );
}
