import { useEffect, useMemo, useRef, useState } from 'react';
import { Icon } from '@iconify/react';
import { animated, to, useSprings } from '@react-spring/web';
import { cn } from '@/shared/utils/cn';
import { getErrorMessage } from '@/shared/utils/error-handler';
import { useKatalog } from '@/features/katalog';
import { ListingCard } from '@/features/landing/components/ListingCard';
import { useLandingFilters } from '@/features/landing/hooks/useLandingFilters';

type CategoryTab = 'Kos Putri' | 'Kos Campur' | 'Kos Putra';

const CATEGORY_TABS: CategoryTab[] = ['Kos Putri', 'Kos Campur', 'Kos Putra'];
const STEP_PERCENT = 108;

function computeCardVisuals(effectiveOffset: number, keepAllVisible: boolean) {
  const sign = Math.sign(effectiveOffset);
  const dist = Math.abs(effectiveOffset);

  const clampedOffset =
    dist <= 1
      ? effectiveOffset
      : sign * (1 + Math.min(dist - 1, 2) * 0.18);
  const xPercent = clampedOffset * STEP_PERCENT;

  const scale =
    dist <= 1
      ? 1 - dist * 0.08
      : Math.max(0.84, 0.92 - Math.min(dist - 1, 2) * 0.05);

  const opacity = keepAllVisible
    ? dist <= 1
      ? 1 - dist * 0.03
      : Math.max(0.85, 0.97 - (dist - 1) * 0.06)
    : dist > 2.4
      ? 0
      : dist > 1
        ? Math.max(0, 0.97 - (dist - 1) * 0.45)
        : 1 - dist * 0.03;

  return { xPercent, scale, opacity };
}

function isPutriListing(text: string): boolean {
  return /\bputri\b/.test(text);
}

function isPutraListing(text: string): boolean {
  return /\bputra\b/.test(text);
}

export function CategorySection() {
  const { filters } = useLandingFilters();
  const { data, isPending, isError, error, refetch, isRefetching } = useKatalog(filters);

  const [selectedTab, setSelectedTab] = useState<CategoryTab>('Kos Campur');
  const [activeIndex, setActiveIndex] = useState(0);

  const dragStartX = useRef<number | null>(null);
  const currentDragX = useRef(0);
  const didDrag = useRef(false);

  useEffect(() => {
    if (!filters.tipe) return;
    if (/putri/i.test(filters.tipe)) setSelectedTab('Kos Putri');
    else if (/putra/i.test(filters.tipe)) setSelectedTab('Kos Putra');
    else setSelectedTab('Kos Campur');
  }, [filters.tipe]);

  const items = useMemo(() => {
    const raw = data ?? [];
    return raw.filter((item) => {
      const cat = `${item.category ?? ''} ${item.name}`.toLowerCase();
      if (selectedTab === 'Kos Putri') return isPutriListing(cat) && !isPutraListing(cat);
      if (selectedTab === 'Kos Putra') return isPutraListing(cat) && !isPutriListing(cat);
      return !isPutriListing(cat) && !isPutraListing(cat);
    });
  }, [data, selectedTab]);

  const total = items.length;
  const safeActive = total > 0 ? Math.min(activeIndex, total - 1) : 0;
  const keepAllVisible = total <= 5;

  const canGoPrev = safeActive > 0;
  const canGoNext = safeActive < total - 1;

  const handlePrev = () => {
    if (canGoPrev) setActiveIndex(safeActive - 1);
  };

  const handleNext = () => {
    if (canGoNext) setActiveIndex(safeActive + 1);
  };

  useEffect(() => {
    setActiveIndex(total >= 3 ? 1 : 0);
    currentDragX.current = 0;
  }, [selectedTab, total]);

  const [springs, api] = useSprings(
    total,
    (idx) => {
      const { xPercent, scale, opacity } = computeCardVisuals(idx - safeActive, keepAllVisible);
      return {
        xPercent,
        scale,
        opacity,
        config: { tension: 280, friction: 30, mass: 0.9 },
      };
    },
    [total, safeActive, selectedTab, keepAllVisible],
  );

  const updateSpringWithDrag = (dx: number, immediate: boolean) => {
    let adjustedDx = dx;
    if ((safeActive === 0 && dx > 0) || (safeActive === total - 1 && dx < 0)) {
      adjustedDx = dx * 0.35;
    }

    const dragOffsetCards = adjustedDx / 370;
    api.start((idx) => {
      const { xPercent, scale, opacity } = computeCardVisuals(
        idx - safeActive + dragOffsetCards,
        keepAllVisible,
      );
      return {
        xPercent,
        scale,
        opacity,
        immediate,
        config: { tension: 280, friction: 30, mass: 0.9 },
      };
    });
  };

  const handlePointerDown = (clientX: number) => {
    dragStartX.current = clientX;
    currentDragX.current = 0;
    didDrag.current = false;
  };

  const handlePointerMove = (clientX: number) => {
    if (dragStartX.current === null) return;
    const dx = clientX - dragStartX.current;
    currentDragX.current = dx;
    if (Math.abs(dx) > 6) didDrag.current = true;
    updateSpringWithDrag(dx, true);
  };

  const handlePointerUp = () => {
    if (dragStartX.current === null) return;
    const dx = currentDragX.current;
    dragStartX.current = null;
    currentDragX.current = 0;

    if (dx < -45 && safeActive < total - 1) {
      setActiveIndex(safeActive + 1);
    } else if (dx > 45 && safeActive > 0) {
      setActiveIndex(safeActive - 1);
    } else {
      updateSpringWithDrag(0, false);
    }
  };

  return (
    <section
      id="rekomendasi"
      aria-labelledby="kategori-title"
      className="relative isolate z-0 scroll-mt-20 overflow-hidden bg-[#F3F8F7] py-16 lg:py-24"
    >
      {/* Ornamen dekoratif */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <Icon
          icon="material-symbols:key-outline"
          className="absolute top-9 left-[5.5%] hidden size-14 -rotate-12 text-[#B8E6DC] md:block"
        />
        <Icon
          icon="ph:asterisk-bold"
          className="absolute top-[22%] left-[15%] hidden size-8 text-[#B8E6DC] md:block"
        />
        <Icon
          icon="ph:asterisk-bold"
          className="absolute bottom-11 left-[5%] hidden size-8 text-[#B8E6DC] md:block"
        />

        <div className="absolute top-24 right-[6.5%] hidden md:block">
          <div className="relative flex size-24 items-center justify-center rounded-full border border-[#8FD4C4]/55">
            <div className="size-[76%] rounded-full bg-[#BCEAE0]/70" />
            <span className="absolute top-1.5 -left-3.5 size-2.5 rotate-45 rounded-[2px] bg-[#49A694]/70" />
            <span className="absolute -top-2.5 -left-1.5 size-1.5 rounded-full bg-[#7EC9BA]" />
            <span className="absolute right-1.5 -bottom-1 size-2 rounded-full bg-[#47B89C]" />
          </div>
          <div className="mt-1.5 -ml-3 grid grid-cols-4 gap-1.5">
            {Array.from({ length: 12 }, (_, i) => (
              <span key={i} className="size-1 rounded-full bg-[#85CBB9]/65" />
            ))}
          </div>
        </div>
      </div>

      <div className="relative mx-auto flex max-w-[1280px] flex-col items-center gap-9 px-4 sm:px-6 lg:px-10">
        {/* Heading Center */}
        <div className="flex max-w-2xl flex-col items-center gap-3 text-center">
          <h2 id="kategori-title" className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl lg:text-[40px]">
            Pilih Kategori Kos Sesuai Kebutuhanmu
          </h2>
          <p className="text-xs leading-relaxed text-body sm:text-sm lg:text-base">
            Setiap orang punya standar kenyamanan yang berbeda. Pilih jenis kamar yang paling sesuai dengan gaya hidup, rutinitas kerja, dan preferensi pribadimu.
          </p>
        </div>

        {/* Tab Kategori + Garis Penghubung Bertitik */}
        <div className="flex w-full items-center justify-center gap-3.5">
          <div className="hidden items-center sm:flex">
            <span className="h-px w-24 bg-[#C4E5DC]" />
            <span className="size-1.5 rounded-full bg-[#89CEBE]" />
          </div>

          <div
            role="tablist"
            aria-label="Pilih kategori kos"
            className="inline-flex items-center gap-1 rounded-2xl bg-white p-1.5 shadow-[0_6px_20px_-6px_rgba(0,104,95,0.1)]"
          >
            {CATEGORY_TABS.map((tab) => {
              const isSelected = selectedTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedTab(tab)}
                  className={cn(
                    'rounded-xl px-5 py-2.5 text-xs font-bold tracking-wide transition-all duration-300 sm:text-sm',
                    isSelected
                      ? 'bg-brand text-white shadow-[0_6px_16px_-4px_rgba(0,104,95,0.35)]'
                      : 'text-body hover:bg-surface-low hover:text-ink',
                  )}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          <div className="hidden items-center sm:flex">
            <span className="size-1.5 rounded-full bg-[#89CEBE]" />
            <span className="h-px w-24 bg-[#C4E5DC]" />
          </div>
        </div>

        {/* Center-Focus Stacked Carousel */}
        {isPending ? (
          <div className="grid w-full max-w-[1140px] grid-cols-1 items-center gap-6 md:grid-cols-3">
            <div className="hidden h-[430px] scale-[0.92] animate-pulse rounded-3xl bg-white/80 md:block" />
            <div className="h-[490px] animate-pulse rounded-3xl bg-white shadow-[0_24px_48px_-12px_rgba(0,104,95,0.2)]" />
            <div className="hidden h-[430px] scale-[0.92] animate-pulse rounded-3xl bg-white/80 md:block" />
          </div>
        ) : isError ? (
          <div className="flex w-full max-w-lg flex-col items-center gap-3 rounded-3xl bg-white p-8 text-center shadow-sm">
            <Icon icon="material-symbols:cloud-off-outline" className="size-10 text-brand" aria-hidden="true" />
            <p className="text-sm font-semibold text-ink">Gagal memuat daftar kos</p>
            <p className="text-2xs text-body">{getErrorMessage(error)}</p>
            <button
              type="button"
              onClick={() => void refetch()}
              disabled={isRefetching}
              className="rounded-xl bg-brand px-4 py-2.5 text-sm font-bold text-white disabled:opacity-60"
            >
              {isRefetching ? 'Memuat…' : 'Coba Lagi'}
            </button>
          </div>
        ) : total === 0 ? (
          <div className="flex w-full max-w-lg flex-col items-center gap-2 rounded-3xl bg-white p-10 text-center shadow-sm">
            <Icon icon="material-symbols:search-off" className="size-10 text-subtle" aria-hidden="true" />
            <p className="text-sm font-medium text-muted">Belum ada data {selectedTab} yang tersedia.</p>
          </div>
        ) : (
          <div className="flex w-full flex-col items-center gap-7">
            <div className="relative flex w-full max-w-[1220px] items-center justify-center">
              {/* Tanda Panah Kiri */}
              {total > 1 && (
                <button
                  type="button"
                  onClick={handlePrev}
                  disabled={!canGoPrev}
                  aria-label="Kos sebelumnya"
                  className={cn(
                    'z-40 flex size-11 shrink-0 items-center justify-center rounded-full border border-brand/15 bg-white text-brand shadow-[0_10px_25px_-6px_rgba(0,104,95,0.2)] transition-all duration-200 sm:size-12',
                    'absolute top-1/2 left-1 -translate-y-1/2 lg:left-2',
                    canGoPrev
                      ? 'cursor-pointer hover:scale-105 hover:bg-brand hover:text-white active:scale-95'
                      : 'cursor-not-allowed opacity-35',
                  )}
                >
                  <Icon icon="material-symbols:chevron-left-rounded" className="size-7" aria-hidden="true" />
                </button>
              )}

              <div
                onMouseDown={(e) => handlePointerDown(e.clientX)}
                onMouseMove={(e) => handlePointerMove(e.clientX)}
                onMouseUp={handlePointerUp}
                onMouseLeave={handlePointerUp}
                onTouchStart={(e) => handlePointerDown(e.touches[0].clientX)}
                onTouchMove={(e) => handlePointerMove(e.touches[0].clientX)}
                onTouchEnd={handlePointerUp}
                className="relative flex h-[515px] w-full max-w-[1160px] cursor-grab items-center justify-center overflow-visible select-none active:cursor-grabbing sm:h-[540px]"
              >
                {springs.map((style, idx) => {
                  const item = items[idx];
                  if (!item) return null;
                  const offset = idx - safeActive;
                  const dist = Math.abs(offset);
                  const isCenter = offset === 0;
                  const isSide = dist === 1;

                  if (!keepAllVisible && dist > 3) return null;

                  const zIndex = Math.max(5, 40 - dist * 10);

                  return (
                    <animated.div
                      key={item.id}
                      onClick={() => {
                        if (!didDrag.current && isSide) {
                          setActiveIndex(idx);
                        }
                      }}
                      style={{
                        transform: to(
                          [style.xPercent, style.scale],
                          (x, s) => `translate3d(calc(-50% + ${x}%), -50%, 0) scale(${s})`,
                        ),
                        opacity: style.opacity,
                        zIndex,
                      }}
                      className={cn(
                        'absolute top-1/2 left-1/2 w-[85vw] max-w-[365px] will-change-transform sm:w-[345px] lg:w-[375px]',
                        !isCenter && 'hidden md:block',
                        isSide && 'cursor-pointer',
                        dist > 1 && 'pointer-events-none',
                      )}
                    >
                      <ListingCard
                        listing={item}
                        index={idx}
                        featured={isCenter}
                        className={cn(!isCenter && 'pointer-events-none')}
                      />
                    </animated.div>
                  );
                })}
              </div>

              {/* Tanda Panah Kanan */}
              {total > 1 && (
                <button
                  type="button"
                  onClick={handleNext}
                  disabled={!canGoNext}
                  aria-label="Kos berikutnya"
                  className={cn(
                    'z-40 flex size-11 shrink-0 items-center justify-center rounded-full border border-brand/15 bg-white text-brand shadow-[0_10px_25px_-6px_rgba(0,104,95,0.2)] transition-all duration-200 sm:size-12',
                    'absolute top-1/2 right-1 -translate-y-1/2 lg:right-2',
                    canGoNext
                      ? 'cursor-pointer hover:scale-105 hover:bg-brand hover:text-white active:scale-95'
                      : 'cursor-not-allowed opacity-35',
                  )}
                >
                  <Icon icon="material-symbols:chevron-right-rounded" className="size-7" aria-hidden="true" />
                </button>
              )}
            </div>

            {/* Pagination Dots Bulat */}
            {total > 1 && (
              <div className="flex items-center justify-center gap-2.5" role="tablist" aria-label="Navigasi slide kos">
                {items.map((item, idx) => {
                  const activeDot = idx === safeActive;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-label={`Lihat kos ke-${idx + 1}: ${item.name}`}
                      aria-selected={activeDot}
                      onClick={() => setActiveIndex(idx)}
                      className={cn(
                        'rounded-full transition-all duration-300',
                        activeDot
                          ? 'size-3 bg-brand'
                          : 'size-2 bg-slate-200 hover:bg-brand/45',
                      )}
                    />
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
