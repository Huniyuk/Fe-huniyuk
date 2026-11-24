import { useEffect, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { PATHS } from '@/shared/config/paths';
import { getErrorMessage } from '@/shared/utils/error-handler';
import { Breadcrumb } from '@/shared/components/layout/Breadcrumb';
import { Badge } from '@/shared/components/ui/Badge';
import { Button } from '@/shared/components/ui/Button';
import { AppShell } from '@/features/account';
import { ActiveBill } from '@/features/tagihan/components/ActiveBill';
import { BillingInfoCards, HistoryBanner } from '@/features/tagihan/components/BillingInfoCards';
import { InvoiceSkeleton, StatePanel } from '@/features/tagihan/components/TagihanStates';
import { useTagihanAktif } from '@/features/tagihan/hooks/useTagihan';

export function TagihanView() {
  const { data: tagihan, isPending, isError, error, refetch, isRefetching } = useTagihanAktif();

  useEffect(() => {
    document.title = 'Tagihan & Pembayaran | HuniYuk';
  }, []);

  let body: ReactNode;
  if (isPending) {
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
    body = <ActiveBill tagihan={tagihan} />;
  }

  return (
    <AppShell>
      <div className="mx-auto flex max-w-[1296px] flex-col gap-8 px-4 py-8 sm:px-8 lg:py-10">
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Breadcrumb items={[{ label: 'Dashboard', to: PATHS.tenant }, { label: 'Tagihan & Pembayaran' }]} />
            <Badge tone="successSoft" shape="pill" icon="material-symbols:verified-user-outline">
              Pembayaran Terproteksi Escrow 100%
            </Badge>
          </div>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex max-w-[772px] flex-col gap-2">
              <h1 className="text-2xl leading-tight font-extrabold text-ink sm:text-[32px]">Tagihan Sewa &amp; Pembayaran Kamar</h1>
              <p className="text-sm leading-6 text-body">
                Kelola tagihan sewa berjalan, perpanjangan masa sewa, dan konfirmasi metode pembayaran otomatis Anda secara transparan.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link to={PATHS.faq} className="flex items-center gap-2 rounded-xl border border-line bg-white px-4 py-2.5 text-sm font-semibold text-ink hover:border-brand hover:text-brand">
                <Icon icon="material-symbols:help-outline" className="size-4" aria-hidden="true" />
                Pusat Bantuan
              </Link>
              <Link to={PATHS.tenantBillingHistory} className="flex items-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-white hover:brightness-110">
                <Icon icon="material-symbols:history" className="size-4" aria-hidden="true" />
                Riwayat Pembayaran
              </Link>
            </div>
          </div>
        </div>

        {body}

        <BillingInfoCards />
        <HistoryBanner />
      </div>
    </AppShell>
  );
}
