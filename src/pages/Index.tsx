import { Header } from '@/components/Header';
import { HeroSection } from '@/components/HeroSection';
import { BooksSection } from '@/components/BooksSection';
import { EducationSection } from '@/components/EducationSection';
import { CurrentSection } from '@/components/CurrentSection';
import { ServicesSection } from '@/components/ServicesSection';
import { EventsSection } from '@/components/EventsSection';
import { PersonalGallery } from '@/components/PersonalGallery';
import { ContactSection } from '@/components/ContactSection';
import { Footer } from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <div className="section-divider" />
        <BooksSection />
        <div className="section-divider" />
        <EducationSection />
        <div className="section-divider" />
        <CurrentSection />
        <div className="section-divider" />
        <ServicesSection />
        <div className="section-divider" />
        <EventsSection />
        <div className="section-divider" />
        <PersonalGallery />
        <div className="section-divider" />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
