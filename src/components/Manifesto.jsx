import { m } from 'framer-motion';
import { EASE, stagger } from '../lib/motion';
import './Manifesto.css';

const manifestoLines = [
    {
        text: (
            <>
                Celebramos la <em>dulzura en lo oscuro</em> y la <strong>fuerza en lo frágil</strong>.
            </>
        ),
    },
    {
        text: (
            <>
                Cada prenda es un acto de <em>autenticidad</em>, un juego entre lo tierno y lo rebelde.
            </>
        ),
    },
    {
        text: (
            <>
                Aquí, lo oculto se viste de <strong>belleza</strong> y la moda se convierte en <em>libertad</em>.
            </>
        ),
    },
];

const lineVariants = stagger({ y: 30, delay: 0.2, duration: 0.8 });

export default function Manifesto() {
    return (
        <section className="manifesto">
            <div className="manifesto__container">
                <m.div
                    className="manifesto__ornament"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                >
                    <div className="manifesto__ornament-line" />
                    <div className="manifesto__ornament-diamond" />
                    <div className="manifesto__ornament-line" />
                </m.div>

                <m.blockquote
                    className="manifesto__quote"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 1, ease: EASE }}
                >
                    De la sombra nace nuestro brillo.
                </m.blockquote>

                <div className="manifesto__divider" />

                <div className="manifesto__lines">
                    {manifestoLines.map((line, i) => (
                        <m.p
                            key={i}
                            className="manifesto__line"
                            custom={i}
                            variants={lineVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: '-50px' }}
                        >
                            {line.text}
                        </m.p>
                    ))}
                </div>

                <m.p
                    className="manifesto__label"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.8, duration: 0.8 }}
                >
                    — Manifiesto de Marca —
                </m.p>
            </div>
        </section>
    );
}
