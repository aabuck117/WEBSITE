import Header from './components/Header';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import WhyChooseUs from './components/WhyChooseUs';
import Services from './components/Services';
import FacilityShowcase from './components/FacilityShowcase';
import Gallery from './components/Gallery';
import CeramicCoatings from './components/CeramicCoatings';
import Booking from './components/Booking';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="bg-[#050505] min-h-screen text-white font-sans selection:bg-red-600 selection:text-white flex flex-col pt-[80px]">
      <Header />
      <main className="flex-1 grid grid-cols-12 gap-1 p-1 bg-white/5 max-w-[1920px] mx-auto w-full">
        <Hero />
        <TrustBar />
        <Services />
        <CeramicCoatings />
        <Booking />
        <FacilityShowcase />
        <WhyChooseUs />
        <Gallery />
        <Testimonials />
        <Footer />
      </main>
    </div>
  );
}
