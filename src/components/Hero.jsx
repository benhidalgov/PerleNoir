import { m } from 'framer-motion';
import { EASE } from '../lib/motion';
import { useEntranceShowcased, useEntranceVisible } from '../lib/entrance';
import './Hero.css';

export default function Hero() {
    const entranceVisible = useEntranceVisible();
    // Si el sitio cargó con la pantalla de entrada, esa pantalla ya presentó la
    // marca (logo, nombre y tagline son los mismos): repetir la animación acá
    // sería contarla dos veces, y además retrasa el LCP porque el título no se
    // pinta hasta terminar el fade. Con `initial={false}` el hero aparece
    // compuesto en cuanto el telón se levanta.
    const showcased = useEntranceShowcased();
    const shown = showcased || !entranceVisible;

    return (
        <section id="inicio" className="hero">
            <div className="hero__content">
                <m.div
                    className="hero__logo-container"
                    initial={showcased ? false : { scale: 0, opacity: 0 }}
                    animate={shown ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
                    transition={{ duration: 0.8, ease: EASE }}
                >
                    <img src="/logo-icon.png" alt="Perle Noire Logo" className="hero__logo" />
                </m.div>

                <m.div
                    className="hero__divider"
                    initial={showcased ? false : { width: 0 }}
                    animate={{ width: shown ? 60 : 0 }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                />

                <m.h1
                    className="hero__title"
                    initial={showcased ? false : { opacity: 0, y: 30 }}
                    animate={shown ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                >
                    Perle Noire
                </m.h1>

                <m.p
                    className="hero__tagline"
                    initial={showcased ? false : { opacity: 0, y: 20 }}
                    animate={shown ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                >
                    De la sombra nace nuestro brillo
                </m.p>

                <m.p
                    className="hero__tagline hero__tagline--sub"
                    initial={showcased ? false : { opacity: 0 }}
                    animate={{ opacity: shown ? 1 : 0 }}
                    transition={{ duration: 1, delay: 1 }}
                >
                    Moda Alternativa &amp; Expresiva
                </m.p>
            </div>

            <m.div
                className="hero__scroll"
                initial={showcased ? false : { opacity: 0 }}
                animate={{ opacity: shown ? 1 : 0 }}
                transition={{ delay: 1.5, duration: 1 }}
            >
                <span>Desliza</span>
                <div className="hero__scroll-line" />
            </m.div>
        </section>
    );
}
