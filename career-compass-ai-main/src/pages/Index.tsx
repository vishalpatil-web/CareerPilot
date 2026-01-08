import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import LogoCarousel from '@/components/dashboard/LogoCarousel';
import UnifiedSearch from '@/components/UnifiedSearch';
import FeaturesSection from '@/components/FeaturesSection';
import AIAgentsSection from '@/components/AIAgentsSection';
import CTASection from '@/components/CTASection';
import TestimonialsSection from '@/components/TestimonialsSection';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Navbar />
      <main>
        <HeroSection />
        <UnifiedSearch />
        <LogoCarousel />
        <FeaturesSection />
        <AIAgentsSection />
        <CTASection />
        <TestimonialsSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
