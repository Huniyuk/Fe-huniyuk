import { Icon } from '@iconify/react';
import { WelcomeBanner as BaseBanner } from '@/shared/components/layout/WelcomeBanner';
import { buttonVariants } from '@/shared/components/ui/Button';
import { cn } from '@/shared/utils/cn';

/** Banner sambutan penyewa: teks + tombol Bayar Tagihan & Ajukan Laporan. */
export function WelcomeBanner({ name }: { name: string }) {
  return (
    <BaseBanner
      title={`Halo, ${name}`}
      description={
        <>
          Temukan kos yang sesuai, pantau informasi hunian, dan kelola <br className="hidden xl:inline" />
          kebutuhan selama tinggal dengan mudah untuk pengalaman ngekos yang lebih nyaman.
        </>
      }
      actions={
        <>
          <a href="#tagihan" className={cn(buttonVariants({ variant: 'brand', size: 'lg' }), 'tracking-button')}>
            <Icon icon="material-symbols:account-balance-wallet-outline" className="size-5" aria-hidden="true" />
            Bayar Tagihan
          </a>
          <a href="#aktivitas" className={cn(buttonVariants({ variant: 'light', size: 'lg' }), 'tracking-button')}>
            <Icon icon="material-symbols:build-outline" className="size-5" aria-hidden="true" />
            Ajukan Laporan
          </a>
        </>
      }
    />
  );
}
