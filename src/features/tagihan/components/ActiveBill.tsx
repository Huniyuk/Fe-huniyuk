import { useEffect, useRef, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { notifyApiError } from '@/shared/utils/error-handler';
import { tagihanApi } from '@/features/tagihan/api/tagihan.api';
import { tagihanKeys } from '@/features/tagihan/api/tagihan.keys';
import { InvoiceCard } from '@/features/tagihan/components/InvoiceCard';
import { PaymentInstruction } from '@/features/tagihan/components/PaymentInstruction';
import { PaymentMethods } from '@/features/tagihan/components/PaymentMethods';
import { AutoDebitPanel } from '@/features/tagihan/components/AutoDebitPanel';
import { METODE_OPTIONS, STATUS_META } from '@/features/tagihan/components/tagihan-labels';
import { useCekStatusTagihan, useCheckoutTagihan, useToggleAutoDebit } from '@/features/tagihan/hooks/useTagihan';
import { usePrintKuitansi } from '@/features/tagihan/hooks/usePrintKuitansi';
import type { MetodePembayaran, Tagihan } from '@/features/tagihan/types/tagihan.type';
import { MotionItem } from '@/shared/components/motion/MotionItem';

const isMetode = (v: string | null | undefined): v is MetodePembayaran => METODE_OPTIONS.some((m) => m.value === v);

export function ActiveBill({ tagihan, onPaymentSuccess }: { tagihan: Tagihan; onPaymentSuccess?: (paid: Tagihan) => void }) {
  const [metode, setMetode] = useState<MetodePembayaran>(() => (isMetode(tagihan.transaction?.method) ? tagihan.transaction.method : 'bca_va'));
  const queryClient = useQueryClient();
  const isPollingRef = useRef(false);
  const notifiedPaidRef = useRef(false);
  const checkout = useCheckoutTagihan();
  const cekStatus = useCekStatusTagihan();
  const kuitansi = usePrintKuitansi();
  const autoDebit = useToggleAutoDebit();

  const paid = tagihan.status === 'lunas';
  const instruction = paid ? null : (checkout.data?.transaction ?? (tagihan.status === 'diproses' ? tagihan.transaction : null));

  useEffect(() => {
    if (!instruction || paid) return;

    const timer = window.setInterval(async () => {
      if (isPollingRef.current || notifiedPaidRef.current) return;
      isPollingRef.current = true;
      try {
        const updated = await tagihanApi.status(tagihan.id);
        if (updated?.status === 'lunas' && !notifiedPaidRef.current) {
          notifiedPaidRef.current = true;
          toast.success('Pembayaran berhasil terverifikasi!');
          void queryClient.invalidateQueries({ queryKey: tagihanKeys.all });
          onPaymentSuccess?.(updated);
        }
      } catch {
        // Polling berjalan diam-diam; error sementara tidak perlu mengganggu user.
      } finally {
        isPollingRef.current = false;
      }
    }, 4000);

    return () => window.clearInterval(timer);
  }, [instruction, paid, tagihan.id, queryClient, onPaymentSuccess]);

  const pay = () =>
    checkout.mutate(
      { id: tagihan.id, metode },
      {
        onSuccess: () => {
          notifiedPaidRef.current = false;
          toast.success('Instruksi pembayaran dibuat. Selesaikan pembayaran sebelum batas waktu.');
        },
        onError: notifyApiError,
      },
    );

  const checkStatus = () =>
    cekStatus.mutate(tagihan.id, {
      onSuccess: (updated) => {
        const s = updated?.status ?? tagihan.status;
        if (s === 'lunas') {
          if (!notifiedPaidRef.current) {
            notifiedPaidRef.current = true;
            toast.success('Pembayaran terverifikasi. Terima kasih!');
          }
          if (updated) onPaymentSuccess?.(updated);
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
      <MotionItem>
        <InvoiceCard
          tagihan={tagihan}
          onPay={pay}
          paying={checkout.isPending}
          onDownload={() => kuitansi.print(tagihan.id)}
          downloading={kuitansi.pendingId === tagihan.id}
          hasInstruction={Boolean(instruction)}
        />
      </MotionItem>

      {instruction && (
        <MotionItem>
          <PaymentInstruction transaction={instruction} total={tagihan.total} onCheckStatus={checkStatus} checking={cekStatus.isPending} />
        </MotionItem>
      )}

      {!paid && (
        <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <PaymentMethods value={metode} onChange={setMetode} disabled={checkout.isPending} hasInstruction={Boolean(instruction)} />
          <MotionItem index={2}>
            <AutoDebitPanel active={autoDebitOn} saving={autoDebit.isPending} dueDay={dueDay} onToggle={toggleAutoDebit} />
          </MotionItem>
        </div>
      )}
    </>
  );
}
