import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Manifesto from '../components/Manifesto';
import Projects from '../components/Projects';
import About from '../components/About';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import { SilkThreadConnector, LaceDivider } from '../components/LaceDivider';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main style={{ position: 'relative', overflow: 'hidden' }}>
        <Hero />
        <SilkThreadConnector variant="gold" />
        <Manifesto />
        <SilkThreadConnector variant="gold" />
        <Projects />
        <SilkThreadConnector variant="gold" />
        <About />
        <SilkThreadConnector variant="gold" />
        <Contact />
      </main>
      <LaceDivider variant="gold" />
      <Footer />
    </>
  );
}
