import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Manifesto from '../components/Manifesto';
import Projects from '../components/Projects';
import About from '../components/About';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import { GradualLaceDivider } from '../components/LaceDivider';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main style={{ position: 'relative', overflow: 'hidden' }}>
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
