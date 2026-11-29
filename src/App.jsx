import { useCallback, useEffect, useState } from 'react';
import { ScrollTrigger } from './lib/gsap';
import Preloader from './components/Preloader/Preloader';
import CustomCursor from './components/CustomCursor/CustomCursor';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import Hero from './sections/Hero/Hero';
import Projects from './sections/Projects/Projects';
import Technologies from './sections/Technologies/Technologies';
import About from './sections/About/About';
import Contact from './sections/Contact/Contact';

export default function App() {
  const [ready, setReady] = useState(false);
  const handleReady = useCallback(() => setReady(true), []);

  useEffect(() => {
    if (!ready) return undefined;
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [ready]);

  return (
    <>
      <a className="skip-link" href="#projetos">
        Pular para o conteúdo
      </a>
      <Preloader onReady={handleReady} />
      <CustomCursor />
      <Navbar ready={ready} />
      <main>
        <Hero ready={ready} />
        <Projects />
        <Technologies />
        <About />
        <Contact />
      </main>
      <Footer />
      <div className="grain" aria-hidden="true" />
    </>
  );
}
