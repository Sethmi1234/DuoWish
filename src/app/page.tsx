import { Navbar } from '@/components/landing/Navbar';
import { HeroSection } from '@/components/landing/HeroSection';
import { HowItWorks } from '@/components/landing/HowItWorks';
import { FeaturedTemplates } from '@/components/landing/FeaturedTemplates';
import { FeaturesShowcase } from '@/components/landing/FeaturesShowcase';
import { FinalCTA } from '@/components/landing/FinalCTA';
import { Footer } from '@/components/landing/Footer';

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <HowItWorks />
        <FeaturedTemplates />
        <FeaturesShowcase />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
