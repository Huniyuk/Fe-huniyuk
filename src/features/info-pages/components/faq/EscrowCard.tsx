import { Icon } from '@iconify/react';
import { escrowSteps } from '@/features/info-pages/data/faq.data';

/** Kolom kiri section FAQ: kartu escrow + alur 3 langkah + callout darurat. */
export function EscrowCard() {
  return (
    <aside className="flex flex-col gap-6 lg:sticky lg:top-28">
      <div className="overflow-hidden rounded-3xl bg-white shadow-[0_10px_30px_-10px_rgba(0,104,95,0.18)]">
        <div className="relative h-52">
          <img src="/images/room-204.jpg" alt="Kamar kos terverifikasi HuniYuk" className="size-full object-cover" />
          <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-teal-950/95 via-teal-900/60 to-transparent" />
          <div className="absolute inset-x-5 bottom-4">
            <p className="flex items-center gap-1.5 text-2xs font-bold tracking-[0.1em] text-teal-200 uppercase">
              <Icon icon="material-symbols:verified-user" className="size-4" aria-hidden="true" />
              Keamanan Terjamin
            </p>
            <h2 className="pt-1 text-xl leading-7 font-bold text-white">Sistem Escrow Rekening Bersama HuniYuk</h2>
          </div>
        </div>

        <div className="flex flex-col gap-4 p-5">
          <p className="text-sm leading-6 text-body">
            Uang sewa kamu tidak langsung diteruskan ke pemilik kos. Dana ditahan aman di rekening bersama sampai kamar
            terbukti sesuai saat check-in.
          </p>
          <ol className="flex flex-col gap-3">
            {escrowSteps.map((step, i) => (
              <li key={step} className="flex items-center gap-3">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand text-xs font-bold text-white">{i + 1}</span>
                <span className="text-sm font-semibold text-ink">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="flex gap-3 rounded-2xl border border-danger/20 bg-danger-soft p-4">
        <Icon icon="material-symbols:emergency-home-outline" className="size-6 shrink-0 text-danger" aria-hidden="true" />
        <div className="flex flex-col gap-1">
          <p className="text-sm font-bold text-danger-ink">Kondisi Darurat di Kamar?</p>
          <p className="text-xs leading-5 text-body">Pipa pecah, korsleting listrik, atau kunci rusak? Hubungi hotline teknisi 24 jam kami.</p>
          <a href="tel:02150887799" className="flex w-fit items-center gap-1 pt-1 text-sm font-bold text-danger hover:underline">
            <Icon icon="material-symbols:call" className="size-4" aria-hidden="true" />
            +62 (021) 5088-7799
          </a>
        </div>
      </div>
    </aside>
  );
}
