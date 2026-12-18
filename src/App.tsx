import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { AboutSection } from './components/AboutSection';
import { BookingAndContactSection } from './components/BookingAndContactSection';
import { FooterAndFloatingWhatsApp } from './components/FooterAndFloatingWhatsApp';
import { GallerySection } from './components/GallerySection';
import { HairSpaExperienceSection } from './components/HairSpaExperienceSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PackagesSection } from './components/PackagesSection';
import { ProductsSection } from './components/ProductsSection';
import { ServicesSection } from './components/ServicesSection';
import { TestimonialsAndFaqSection } from './components/TestimonialsAndFaqSection';
import { TransformationSliderSection } from './components/TransformationSliderSection';
import { WhyChooseSection } from './components/WhyChooseSection';

export default function App() {
  const [preselectedService, setPreselectedService] = useState<string | undefined>(undefined);

  const handleSelectServiceForBooking = (serviceTitle: string) => {
    setPreselectedService(serviceTitle);
    const bookingEl = document.getElementById('booking');
    if (bookingEl) {
      bookingEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F2EDE4] text-[#29251F]">
        <Navbar />
        <main>
          <HeroSection />
          <AboutSection />
          <ServicesSection onSelectServiceForBooking={handleSelectServiceForBooking} />
          <HairSpaExperienceSection />
          <TransformationSliderSection />
          <WhyChooseSection />
          <GallerySection />
          <ProductsSection />
          <PackagesSection />
          <TestimonialsAndFaqSection />
          <BookingAndContactSection preselectedService={preselectedService} />
        </main>
        <FooterAndFloatingWhatsApp />
      </div>
    </MotionConfig>
  );
}
