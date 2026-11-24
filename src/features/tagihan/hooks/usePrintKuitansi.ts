import { toast } from 'sonner';
import { getErrorMessage } from '@/shared/utils/error-handler';
import { renderKuitansi } from '@/features/tagihan/components/kuitansi-print';
import { useKuitansi } from '@/features/tagihan/hooks/useTagihan';

export function usePrintKuitansi() {
  const kuitansi = useKuitansi();

  const print = (id: string) => {
    const tab = window.open('', '_blank');
    if (!tab) {
      toast.error('Izinkan pop-up di browser untuk membuka kuitansi.');
      return;
    }
    tab.document.write('<p style="font-family:sans-serif;padding:24px">Memuat kuitansi…</p>');
    kuitansi.mutate(id, {
      onSuccess: (data) => {
        try {
          renderKuitansi(tab, data);
        } catch (error) {
          tab.close();
          toast.error(getErrorMessage(error));
        }
      },
      onError: (error) => {
        tab.close();
        toast.error(getErrorMessage(error));
      },
    });
  };

  return { print, pendingId: kuitansi.isPending ? kuitansi.variables : null };
}
