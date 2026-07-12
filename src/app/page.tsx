import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import StatementSection from '@/components/StatementSection';
import CapabilitiesSection from '@/components/CapabilitiesSection';
import PillarsSection from '@/components/PillarsSection';
import ArchitectureSection from '@/components/ArchitectureSection';
import SpecsSection from '@/components/SpecsSection';
import ConceptSection from '@/components/ConceptSection';
import IndustriesSection from '@/components/IndustriesSection';
import CTASection from '@/components/CTASection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <StatementSection />
        <CapabilitiesSection />
        <PillarsSection />
        <ArchitectureSection />
        <SpecsSection />
        <ConceptSection />
        <IndustriesSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
