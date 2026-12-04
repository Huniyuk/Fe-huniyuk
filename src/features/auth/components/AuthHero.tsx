export function AuthHero() {
  return (
    <aside
      className="relative hidden h-dvh overflow-hidden bg-[#0B8778] lg:col-span-6 lg:block"
      aria-hidden="true"
    >
      <div className="relative z-10 max-w-[520px] pt-12 pr-8 pl-12 text-white xl:pt-16 xl:pl-16">
        <h2 className="text-[42px] leading-[1.13] font-extrabold tracking-[-0.025em] xl:text-[48px]">
          Tempat baru,
          <br />
          Cerita baru
        </h2>
        <p className="mt-3.5 max-w-[420px] text-[17px] leading-7 font-normal text-white/90 xl:text-[19px]">
          Temukan tempat tinggal yang cocok untuk perjalanan barumu.
        </p>
      </div>

      {/* Diperbesar sedikit ke h-[80dvh] agar rumput kiri bergeser lebih dekat ke garis tengah */}
      <img
        src="/images/auth-building.webp"
        alt=""
        className="pointer-events-none absolute right-0 bottom-0 h-[80dvh] w-auto max-w-none object-contain object-right-bottom select-none"
      />
    </aside>
  );
}