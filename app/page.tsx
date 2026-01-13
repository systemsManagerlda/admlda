// app/page.tsx
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import MissionVision from './components/MissionVision';
import Values from './components/Values';
import Services from './components/Services';
import CompetitiveAdvantages from './components/CompetitiveAdvantages';
import MarketImpact from './components/MarketImpact';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-900">
      <Navbar />
      <Hero />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
        <About />
        <MissionVision />
        <Values />
        <Services />
        <CompetitiveAdvantages />
        <MarketImpact />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}