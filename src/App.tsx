import { Header } from './components/Header/Header';
import { Hero } from './components/Hero/Hero';
import { WhyChooseUs } from './components/WhyChooseUs/WhyChooseUs';
import { FounderSection } from './components/FounderSection/FounderSection';
import { ServicesSection } from './components/ServicesSection/ServicesSection';
import { DoctorsSection } from './components/DoctorsSection/DoctorsSection';
import { AppointmentCTA } from './components/AppointmentCTA/AppointmentCTA';
import { Footer } from './components/Footer/Footer';

export function App() {
  return (
    <div id="top">
      <Header />
      <main>
        <Hero />
        <WhyChooseUs />
        <FounderSection />
        <ServicesSection />
        <DoctorsSection />
        <AppointmentCTA />
      </main>
      <Footer />
    </div>
  );
}
