import { Icon } from '@iconify/react';
import { SectionHeading } from '@/features/landing/components/SectionHeading';
import { MotionItem } from '@/shared/components/motion/MotionItem';
import { SafeImage } from '@/shared/components/ui/SafeImage';

const GUIDE_STEPS = [
  {
    number: '01',
    icon: 'material-symbols:manage-search-rounded',
    title: 'Cari Kos Sesuai Kebutuhan',
    description:
      'Masukkan lokasi tujuan, pilih kategori kos, dan sesuaikan pencarian dengan budget serta preferensimu.',
  },
  {
    number: '02',
    icon: 'material-symbols:manage-search-rounded',
    title: 'Cek Detail dan Fasilitas',
    description:
      'Lihat foto kamar, fasilitas, harga sewa, lokasi, serta informasi lengkap sebelum menentukan pilihan.',
  },
  {
    number: '03',
    icon: 'material-symbols:manage-search-rounded',
    title: 'Hubungi Pemilik Kos',
    description:
      'Tanyakan ketersediaan kamar dan informasi tambahan langsung kepada pemilik kos melalui fitur kontak.',
  },
  {
    number: '04',
    icon: 'material-symbols:manage-search-rounded',
    title: 'Booking Kos Pilihanmu',
    description:
      'Lanjutkan proses pemesanan sesuai prosedur yang tersedia dan persiapkan diri untuk menempati kos barumu.',
  },
];

export function StepsSection() {
  return (
    <section aria-labelledby="cara-sewa-title" className="bg-[#F4F6FD] py-16 lg:py-28">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-14 px-4 sm:px-6 lg:px-12">
        <SectionHeading
          id="cara-sewa-title"
          align="center"
          eyebrowStyle="pill"
          eyebrow="Panduan Praktis"
          title="Cara Mudah Sewa Kos Impianmu"
        />

        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Kolom Kiri: Maskot Rumah 3D dengan 1 Garis Bulat Luar & 1 Bulatan Hijau Mint di Dalamnya */}
          <MotionItem className="flex items-center justify-center lg:col-span-5">
            <div className="relative flex size-72 items-center justify-center sm:size-80 lg:size-[360px]">
              {/* 1 garis bulat tipis yang lebih besar dari bulatan hijau mint */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-1 flex items-center justify-center rounded-full border border-[#0B6B5C]/15"
              >
                {/* Bulatan hijau mint di dalamnya */}
                <div className="size-[82%] rounded-full bg-[#D8EFEA]/85" />
              </div>

              <SafeImage
                src="/images/landing/mascot-house.png"
                alt="Maskot Rumah HuniYuk"
                className="relative z-10 w-full max-w-[320px] object-contain"
                fallback={
                  <div className="relative z-10 flex size-56 flex-col items-center justify-center rounded-3xl bg-white p-6 text-center shadow-[0_20px_40px_-12px_rgba(0,104,95,0.2)]">
                    <Icon icon="material-symbols:home-rounded" className="size-24 text-brand" />
                    <span className="mt-2 text-xs font-bold text-brand">HuniYuk Mascot</span>
                  </div>
                }
              />
            </div>
          </MotionItem>

          {/* Kolom Kanan: Stepper Vertikal 01 - 04 */}
          <ol className="relative flex flex-col gap-8 lg:col-span-7">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-5 bottom-10 left-4 w-px bg-[#0B6B5C]/20"
            />

            {GUIDE_STEPS.map((step, i) => (
              <MotionItem as="li" index={i} key={step.number} className="relative flex items-start gap-5">
                <span className="relative z-10 mt-1 flex size-8 shrink-0 items-center justify-center rounded-full bg-[#0B6B5C] text-xs font-extrabold text-white">
                  {step.number}
                </span>

                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-3">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#D8EFEA] text-[#0B6B5C]">
                      <Icon icon={step.icon} className="size-5" aria-hidden="true" />
                    </span>
                    <h3 className="text-lg leading-snug font-extrabold text-ink sm:text-xl">
                      {step.title}
                    </h3>
                  </div>
                  <p className="text-xs leading-relaxed text-body sm:text-sm">
                    {step.description}
                  </p>
                </div>
              </MotionItem>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
