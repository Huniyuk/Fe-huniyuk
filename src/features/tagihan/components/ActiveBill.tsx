import { useState } from 'react';
import { toast } from 'sonner';
import { getErrorMessage, notifyApiError } from '@/shared/utils/error-handler';
import { InvoiceCard } from '@/features/tagihan/components/InvoiceCard';
import { PaymentMethods } from '@/features/tagihan/components/PaymentMethods';
import { AutoDebitPanel } from '@/features/tagihan/components/AutoDebitPanel';
import { STATUS_META, invoiceFileName } from '@/features/tagihan/components/tagihan-labels';
import { useCekStatusTagihan, useCheckoutTagihan, useDownloadKuitansi, useToggleAutoDebit } from '@/features/tagihan/hooks/useTagihan';
import type { MetodePembayaran, Tagihan } from '@/features/tagihan/types/tagihan.type';

export function ActiveBill({ tagihan }: { tagihan: Tagihan }) {
  const [metode, setMetode] = useState<MetodePembayaran>('bca_va');
  const [awaiting, setAwaiting] = useState(false);
  const checkout = useCheckoutTagihan();
  const cekStatus = useCekStatusTagihan();
  const download = useDownloadKuitansi();
  const autoDebit = useToggleAutoDebit();

  const pay = () => {
    const tab = window.open('', '_blank');
    if (tab) tab.opener = null;
    checkout.mutate(
      { id: tagihan.id, metode },
      {
        onSuccess: ({ redirectUrl }) => {
          if (!redirectUrl) {
            tab?.close();
            toast.error('Server tidak mengirim tautan pembayaran. Hubungi pengelola kos.');
            return;
          }
          if (tab) tab.location.href = redirectUrl;
          else window.location.assign(redirectUrl);
          setAwaiting(true);
          toast.info('Selesaikan pembayaran di tab baru, lalu tekan "Cek Status".');
        },
        onError: (error) => {
          tab?.close();
          notifyApiError(error);
        },
      },
    );
  };

  const checkStatus = () =>
    cekStatus.mutate(tagihan.id, {
      onSuccess: (updated) => {
        const s = updated?.status ?? tagihan.status;
        if (s === 'lunas') {
          setAwaiting(false);
          toast.success('Pembayaran terverifikasi. Terima kasih!');
        } else {
          toast.info(`Status tagihan: ${STATUS_META[s].label}.`);
        }
      },
      onError: notifyApiError,
    });

  const toggleAutoDebit = (active: boolean) =>
    autoDebit.mutate(
      { id: tagihan.id, active },
      {
        onSuccess: () => toast.success(active ? 'Auto-debit diaktifkan.' : 'Auto-debit dinonaktifkan.'),
        onError: notifyApiError,
      },
    );

  const dueDay = tagihan.dueDate ? new Date(tagihan.dueDate).getDate() || null : null;
  const autoDebitOn = autoDebit.isPending ? autoDebit.variables.active : tagihan.autoDebit;

  return (
    <>
      <InvoiceCard
        tagihan={tagihan}
        onPay={pay}
        paying={checkout.isPending}
        onDownload={() =>
          download.mutate({ id: tagihan.id, fileName: invoiceFileName(tagihan) }, { onError: (e) => toast.error(getErrorMessage(e)) })
        }
        downloading={download.isPending}
        onCheckStatus={checkStatus}
        checking={cekStatus.isPending}
        awaitingPayment={awaiting}
      />

      {tagihan.status !== 'lunas' && (
        <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <PaymentMethods value={metode} onChange={setMetode} disabled={checkout.isPending} />
          <AutoDebitPanel active={autoDebitOn} saving={autoDebit.isPending} dueDay={dueDay} onToggle={toggleAutoDebit} />
        </div>
      )}
    </>
  );
}
