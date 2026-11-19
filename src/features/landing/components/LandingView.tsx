import { useEffect } from 'react';
import { LandingHeader } from '@/features/landing/components/LandingHeader';
import { HeroSection } from '@/features/landing/components/HeroSection';
import { CategorySection } from '@/features/landing/components/CategorySection';
import { ListingSection } from '@/features/landing/components/ListingSection';
import { AdvantageSection } from '@/features/landing/components/AdvantageSection';
import { StepsSection } from '@/features/landing/components/StepsSection';
import { TestimonialSection } from '@/features/landing/components/TestimonialSection';
import { FaqSection } from '@/features/landing/components/FaqSection';
import { CtaSection } from '@/features/landing/components/CtaSection';
import { LandingFooter } from '@/features/landing/components/LandingFooter';
import { navLinks } from '@/features/landing/data/landing.data';

export function LandingView() {
  // SOP: SEO ringan via document.title untuk halaman publik.
  useEffect(() => {
    document.title = 'HuniYuk — Temukan Kos Nyaman, Strategis & Terpercaya';
  }, []);

  return (
    <div className="min-h-screen bg-surface">
      <LandingHeader links={navLinks} />
      <main>
        <HeroSection />
        <CategorySection />
        <ListingSection />
        <AdvantageSection />
        <StepsSection />
        <TestimonialSection />
        <FaqSection />
        <CtaSection />
      </main>
      <LandingFooter />
    </div>
  );
}
