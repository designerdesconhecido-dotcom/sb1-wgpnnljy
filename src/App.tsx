import Hero from './components/Hero';
import Benefits from './components/Benefits';
import Pillars from './components/Pillars';
import Testimonials from './components/Testimonials';
import Method from './components/Method';
import Features from './components/Features';
import WhatYouGet from './components/WhatYouGet';
import Bonuses from './components/Bonuses';
import Pricing from './components/Pricing';
import Guarantee from './components/Guarantee';
import Results from './components/Results';
import About from './components/About';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Hero />
      <Benefits />
      <Pillars />
      <Testimonials />
      <Method />
      <Features />
      <WhatYouGet />
      <Bonuses />
      <Pricing />
      <Guarantee />
      <Results />
      <About />
      <FAQ />
      <Footer />
    </div>
  );
}

export default App;
