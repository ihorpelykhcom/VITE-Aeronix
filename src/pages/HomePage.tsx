import { HeroSection } from '../components/sections/HeroSection';
import { IndustriesStrip } from '../components/sections/IndustriesStrip';
import { WhyAeronixSection } from '../components/sections/WhyAeronixSection';
import { ServicesSection } from '../components/sections/ServicesSection';
import { ComplianceSection } from '../components/sections/ComplianceSection';
import { ProcessSection } from '../components/sections/ProcessSection';
import { TestimonialsSection } from '../components/sections/TestimonialsSection';
import { FaqSection } from '../components/sections/FaqSection';
import { LatestBlogSection } from '../components/sections/LatestBlogSection';

export function HomePage() {
  return (
    <div>
      <HeroSection />
      <IndustriesStrip />
      <WhyAeronixSection />
      <ServicesSection />
      <ComplianceSection />
      <ProcessSection />
      <TestimonialsSection />
      <FaqSection />
      <LatestBlogSection />
    </div>
  );
}
