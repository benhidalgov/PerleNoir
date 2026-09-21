import { m } from 'framer-motion';
import { EASE } from '../lib/motion';
import './Hero.css';

export default function Hero() {
    return (
        <section id="inicio" className="hero">
            <div className="hero__content">
                <m.div
                    className="hero__logo-container"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.8, ease: EASE }}
                >
                    <img src="/logo-icon.png" alt="Perle Noire Logo" className="hero__logo" />
                </m.div>

                <m.div
                    className="hero__divider"
                    initial={{ width: 0 }}
                    animate={{ width: 60 }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                />

                <m.h1
                    className="hero__title"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                >
                    Perle Noire
                </m.h1>

                <m.p
                    className="hero__tagline"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                >
                    De la sombra nace nuestro brillo
                </m.p>

                <m.p
                    className="hero__tagline hero__tagline--sub"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 1 }}
                >
                    Moda Alternativa &amp; Expresiva
                </m.p>
            </div>

            <m.div
                className="hero__scroll"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
            >
                <span>Desliza</span>
                <div className="hero__scroll-line" />
            </m.div>
        </section>
    );
}
