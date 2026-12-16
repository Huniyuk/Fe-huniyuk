import { Icon } from '@iconify/react';
import { Link } from 'react-router-dom';
import { WelcomeBanner as BaseBanner, bannerActionClass } from '@/shared/components/layout/WelcomeBanner';
import { PATHS } from '@/shared/config/paths';

export function WelcomeBanner({ name }: { name: string }) {
  return (
    <BaseBanner
      actionsStack
      title={`Halo, ${name}`}
      description={
        <>
          Temukan kos yang sesuai, pantau informasi hunian, dan kelola <br className="hidden xl:inline" />
          kebutuhan selama tinggal dengan mudah untuk pengalaman ngekos yang lebih nyaman.
        </>
      }
      actions={
        <>
          <Link to={PATHS.tenantComplaintCreate} className={bannerActionClass.light}>
            <Icon icon="material-symbols:build-outline" className="size-4" aria-hidden="true" />
            Ajukan Laporan
          </Link>
          <a href="#tagihan" className={bannerActionClass.primary}>
            <Icon icon="material-symbols:account-balance-wallet-outline" className="size-4" aria-hidden="true" />
            Bayar Tagihan
          </a>
        </>
      }
    />
  );
}
