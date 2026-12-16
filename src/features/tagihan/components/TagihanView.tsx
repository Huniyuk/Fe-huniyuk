import { useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { PATHS } from '@/shared/config/paths';
import { getErrorMessage } from '@/shared/utils/error-handler';
import { formatRupiah } from '@/shared/utils/format-currency';
import { Breadcrumb } from '@/shared/components/layout/Breadcrumb';
import { WelcomeBanner, bannerActionClass } from '@/shared/components/layout/WelcomeBanner';
import { Badge } from '@/shared/components/ui/Badge';
import { Button } from '@/shared/components/ui/Button';
import { AppShell } from '@/features/account';
import { ActiveBill } from '@/features/tagihan/components/ActiveBill';
import { BillingInfoCards, HistoryBanner } from '@/features/tagihan/components/BillingInfoCards';
import { InvoiceSkeleton, StatePanel } from '@/features/tagihan/components/TagihanStates';
import { usePrintKuitansi } from '@/features/tagihan/hooks/usePrintKuitansi';
import { useTagihanAktif } from '@/features/tagihan/hooks/useTagihan';
import type { Tagihan } from '@/features/tagihan/types/tagihan.type';

export function TagihanView() {
  const { data: tagihan, isPending, isError, error, refetch, isRefetching } = useTagihanAktif();
  const [paidBill, setPaidBill] = useState<Tagihan | null>(null);
  const kuitansi = usePrintKuitansi();

  let body: ReactNode;
  if (paidBill) {
    body = (
      <StatePanel
        icon="material-symbols:check-circle"
        title="Pembayaran Berhasil!"
        description={`Tagihan ${paidBill.invoiceNumber} sebesar ${formatRupiah(paidBill.total)} telah terverifikasi lunas.`}
        action={
          <div className="flex flex-wrap justify-center gap-3">
            <Button variant="brand" onClick={() => kuitansi.print(paidBill.id)} disabled={kuitansi.pendingId === paidBill.id}>
              <Icon icon="material-symbols:receipt-long-outline" className="size-4" aria-hidden="true" />
              {kuitansi.pendingId === paidBill.id ? 'Menyiapkan…' : 'Unduh Kuitansi'}
            </Button>
            <Link
              to={PATHS.tenantBillingHistory}
              className="flex items-center gap-2 rounded-xl border border-line bg-white px-4 py-2.5 text-sm font-semibold text-ink hover:border-brand hover:text-brand"
            >
              <Icon icon="material-symbols:history" className="size-4" aria-hidden="true" />
              Lihat Riwayat Pembayaran
            </Link>
          </div>
        }
      />
    );
  } else if (isPending) {
    body = <InvoiceSkeleton />;
  } else if (isError) {
    body = (
      <StatePanel
        icon="material-symbols:cloud-off-outline"
        title="Gagal memuat tagihan"
        description={getErrorMessage(error)}
        action={
          <Button variant="brand" onClick={() => void refetch()} disabled={isRefetching}>
            {isRefetching ? 'Memuat…' : 'Coba Lagi'}
          </Button>
        }
      />
    );
  } else if (!tagihan) {
    body = (
      <StatePanel
        icon="material-symbols:task-alt"
        title="Tidak ada tagihan aktif"
        description="Semua tagihan sewa Anda sudah lunas. Tagihan periode berikutnya akan muncul di sini saat diterbitkan pengelola."
      />
    );
  } else {
    body = <ActiveBill tagihan={tagihan} onPaymentSuccess={setPaidBill} />;
  }

  return (
    <AppShell>
      <div className="mx-auto flex max-w-[1296px] flex-col gap-8 px-4 py-8 sm:px-8 lg:py-10">
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Breadcrumb items={[{ label: 'Dashboard', to: PATHS.tenant }, { label: 'Tagihan & Pembayaran' }]} />
            <Badge tone="successSoft" shape="pill" icon="material-symbols:verified-user-outline">
              Pembayaran Terproteksi Escrow 100%
            </Badge>
          </div>
          <WelcomeBanner
            actionsStack
            title="Tagihan Sewa & Pembayaran Kamar"
            description="Kelola tagihan sewa berjalan, perpanjangan masa sewa, dan konfirmasi metode pembayaran otomatis Anda secara transparan."
            actions={
              <>
                <Link to={PATHS.faq} className={bannerActionClass.light}>
                  <Icon icon="material-symbols:help-outline" className="size-4" aria-hidden="true" />
                  Pusat Bantuan
                </Link>
                <Link to={PATHS.tenantBillingHistory} className={bannerActionClass.primary}>
                  <Icon icon="material-symbols:history" className="size-4" aria-hidden="true" />
                  Riwayat Pembayaran
                </Link>
              </>
            }
          />
        </div>

        {body}

        <BillingInfoCards />
        <HistoryBanner />
      </div>
    </AppShell>
  );
}
