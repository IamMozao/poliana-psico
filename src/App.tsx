import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Specialty } from './components/Specialty';
import { Highlights } from './components/Highlights';
import { Steps } from './components/Steps';
import { ReviewsSection } from './components/ReviewsSection';
import { Gallery } from './components/Gallery';
import { Location } from './components/Location';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';

export function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Specialty />
        <Highlights />
        <Steps />
        <ReviewsSection />
        <Gallery />
        <Location />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
