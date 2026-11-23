import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { PATHS } from '@/shared/config/paths';
import { Breadcrumb } from '@/shared/components/layout/Breadcrumb';
import { Badge } from '@/shared/components/ui/Badge';
import { Button } from '@/shared/components/ui/Button';
import { ResultDialog } from '@/shared/components/feedback/dialogs';
import { AppShell } from '@/features/account';
import { FormSection } from '@/features/laporan-kerusakan/components/FormSection';
import { ReporterSection } from '@/features/laporan-kerusakan/components/ReporterSection';
import { DamageDetailsSection } from '@/features/laporan-kerusakan/components/DamageDetailsSection';
import { EvidenceUploader } from '@/features/laporan-kerusakan/components/EvidenceUploader';
import { useLaporanForm } from '@/features/laporan-kerusakan/hooks/useLaporanForm';
import { MAX_IMAGES, MAX_VIDEOS } from '@/features/laporan-kerusakan/schemas/laporan.schema';

const BACK_TO_LIST = `${PATHS.tenant}#aktivitas`;

export function LaporanFormView() {
  const navigate = useNavigate();
  const f = useLaporanForm();

  useEffect(() => {
    document.title = 'Buat Laporan Kerusakan | HuniYuk';
  }, []);

  const draft = f.result?.kind === 'draft';

  return (
    <AppShell>
      <div className="mx-auto flex max-w-[1296px] flex-col gap-6 px-4 py-8 sm:px-8 lg:py-10">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex max-w-[720px] flex-col gap-3">
            <Breadcrumb items={[{ label: 'Dashboard', to: PATHS.tenant }, { label: 'Laporan & Keluhan', to: BACK_TO_LIST }, { label: 'Buat Laporan Baru' }]} />
            <h1 className="text-2xl leading-tight font-extrabold text-ink sm:text-[32px]">Formulir Laporan Kendala &amp; Kerusakan Kamar</h1>
            <p className="text-sm leading-6 text-body">
              Sampaikan kendala fasilitas kamar Anda dengan detail agar tim teknisi HuniYuk dapat segera menindaklanjuti dan menjadwalkan perbaikan secara terstruktur.
            </p>
          </div>
          <Link
            to={BACK_TO_LIST}
            className="flex shrink-0 items-center gap-2 self-start rounded-xl border border-line bg-white px-4 py-2.5 text-sm font-semibold text-ink transition hover:border-brand hover:text-brand lg:self-auto"
          >
            <Icon icon="material-symbols:arrow-back" className="size-4" aria-hidden="true" />
            Kembali ke Daftar Laporan
          </Link>
        </div>

        <form noValidate onSubmit={f.submit('sent')} className="flex flex-col gap-6">
          <ReporterSection form={f.form} user={f.user} kosOptions={f.kosOptions} roomLine={f.roomLine} />
          <DamageDetailsSection form={f.form} />

          <FormSection
            id="bagian-3"
            step={3}
            icon="material-symbols:photo-camera-outline"
            title="Unggah Bukti Foto / Video"
            subtitle="Bantu teknisi menyiapkan sparepart yang tepat sebelum datang"
            aside={
              <Badge tone="neutral" shape="pill">
                Maks. {MAX_IMAGES} Foto &amp; {MAX_VIDEOS} Video
              </Badge>
            }
          >
            <EvidenceUploader files={f.files} onChange={f.setFiles} serverError={f.evidenceError} />
          </FormSection>

          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <Button variant="secondary" size="lg" disabled={f.pending} onClick={() => void f.submit('draft')()}>
              <Icon icon="material-symbols:save-outline" className="size-5" aria-hidden="true" />
              {f.submitting === 'draft' ? 'Menyimpan…' : 'Simpan Draf Laporan'}
            </Button>
            <Button type="submit" variant="brand" size="lg" disabled={f.pending}>
              <Icon icon="material-symbols:send-outline" className="size-5" aria-hidden="true" />
              {f.submitting === 'sent' ? 'Mengirim…' : 'Kirim Laporan Kerusakan Sekarang'}
            </Button>
          </div>
        </form>
      </div>

      <ResultDialog
        open={f.result !== null}
        onClose={f.closeResult}
        variant={draft ? 'saved' : 'processing'}
        title={draft ? 'Draf laporan tersimpan' : 'Laporan kerusakan terkirim!'}
        description={
          draft
            ? 'Draf bisa Anda lengkapi dan kirim kapan saja.'
            : `Tim pengelola akan meninjau laporan Anda${f.result?.ticket ? ` (tiket ${f.result.ticket})` : ''} dan mengabari lewat WhatsApp.`
        }
        actionLabel="Kembali ke Dashboard"
        onAction={() => navigate(PATHS.tenant)}
      />
    </AppShell>
  );
}
