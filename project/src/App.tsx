import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLenis } from './hooks';
import { LoadingScreen, Navbar, Footer } from './components/layout';
import { AnimatedCursor } from './components/ui';
import {
  Hero,
  About,
  Skills,
  Projects,
  Experience,
  Services,
  Testimonials,
  Contact,
} from './components/sections';

gsap.registerPlugin(ScrollTrigger);

function App() {
  useLenis();

  useEffect(() => {
    ScrollTrigger.refresh();
    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-dark-950 text-white overflow-x-hidden">
      <LoadingScreen />
      <AnimatedCursor />
      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Services />
        <Testimonials />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
