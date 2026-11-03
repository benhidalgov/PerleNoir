import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Manifesto from '../components/Manifesto';
import Projects from '../components/Projects';
import About from '../components/About';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import { GradualLaceDivider } from '../components/LaceDivider';
import { usePageMeta } from '../lib/meta';

export default function HomePage() {
  // Al volver de una colección, restaura el título y la descripción de portada
  usePageMeta();

  return (
    <>
      <Navbar />
      <main id="contenido" tabIndex={-1} style={{ position: 'relative', overflow: 'hidden' }}>
        <Hero />
        <GradualLaceDivider variant="gold" />
        <Manifesto />
        <GradualLaceDivider variant="gold" />
        <Projects />
        <GradualLaceDivider variant="gold" />
        <About />
        <GradualLaceDivider variant="gold" />
        <Contact />
      </main>
      <GradualLaceDivider variant="gold" />
      <Footer />
    </>
  );
}
