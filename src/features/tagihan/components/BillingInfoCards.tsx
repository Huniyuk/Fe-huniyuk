import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { PATHS } from '@/shared/config/paths';
import { Card } from '@/shared/components/ui/Card';
import { IconBox, type IconBoxTone } from '@/shared/components/ui/IconBox';
import { MotionGroup } from '@/shared/components/motion/MotionGroup';
import { MotionItem } from '@/shared/components/motion/MotionItem';

const CARDS: { icon: string; tone: IconBoxTone; title: string; body: string; cta: string; to: string }[] = [
  {
    icon: 'material-symbols:event-repeat-outline',
    tone: 'teal',
    title: 'Butuh Perpanjangan Tempo?',
    body: 'Jika tanggal gajian Anda bergeser, Anda dapat mengajukan penundaan jatuh tempo maksimal hingga 3 hari kerja tanpa penalti.',
    cta: 'Ajukan Dispensasi Tanggal',
    to: PATHS.contact,
  },
  {
    icon: 'material-symbols:gavel',
    tone: 'mint',
    title: 'Kebijakan Denda Transparan',
    body: 'Denda keterlambatan baru diberlakukan terhitung mulai H+3 setelah jatuh tempo. Kami selalu memprioritaskan komunikasi dua arah.',
    cta: 'Pelajari Tata Tertib Hunian',
    to: PATHS.faq,
  },
  {
    icon: 'material-symbols:support-agent',
    tone: 'indigo',
    title: 'Kendala Pembayaran?',
    body: 'Saldo terpotong namun tagihan belum lunas? Tim finance HuniYuk siap memverifikasi mutasi rekening Anda secara langsung.',
    cta: 'Hubungi Finance Officer Kos',
    to: PATHS.contact,
  },
];

export function BillingInfoCards() {
  return (
    <MotionGroup className="grid gap-5 md:grid-cols-3">
      {CARDS.map((c, i) => (
        <MotionItem key={c.title} index={i} hover className="h-full">
          <Card className="flex h-full flex-col gap-4 p-6">
            <div className="flex items-center gap-3">
              <IconBox icon={c.icon} tone={c.tone} />
              <h3 className="text-base font-bold text-ink">{c.title}</h3>
            </div>
            <p className="flex-1 text-sm leading-6 text-body">{c.body}</p>
            <Link to={c.to} className="flex items-center gap-1 text-sm font-semibold text-brand hover:underline">
              {c.cta}
              <Icon icon="material-symbols:arrow-forward" className="size-4" aria-hidden="true" />
            </Link>
          </Card>
        </MotionItem>
      ))}
    </MotionGroup>
  );
}

export function HistoryBanner() {
  return (
    <section className="flex flex-col gap-4 rounded-2xl bg-inverse p-6 text-on-inverse sm:flex-row sm:items-center sm:justify-between sm:p-8">
      <div className="flex items-start gap-4">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-white/10">
          <Icon icon="material-symbols:receipt-long-outline" className="size-6" aria-hidden="true" />
        </span>
        <div className="flex max-w-[654px] flex-col gap-1">
          <h3 className="text-lg font-bold text-white">Mencari Arsip Bukti Bayar &amp; Kuitansi Sebelumnya?</h3>
          <p className="text-sm text-on-inverse/80">
            Seluruh transaksi dari awal masa huni tersimpan rapi dan dapat diunduh untuk kebutuhan reimburse kantor atau orang tua.
          </p>
        </div>
      </div>
      <Link
        to={PATHS.tenantBillingHistory}
        className="flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-ink transition hover:bg-surface-low"
      >
        Lihat Seluruh Riwayat Pembayaran Sebelumnya
        <Icon icon="material-symbols:arrow-forward" className="size-4" aria-hidden="true" />
      </Link>
    </section>
  );
}
