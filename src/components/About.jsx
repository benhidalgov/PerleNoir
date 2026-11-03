import { m } from 'framer-motion';
import { EASE, stagger } from '../lib/motion';
import { getPortrait } from '../data/portrait';
import ProgressiveImage from './ProgressiveImage';
import './About.css';

const sections = [
    {
        id: 'mision',
        title: 'Misión',
        text: 'Perle Noire busca crear moda auténtica que desafíe lo convencional y abrace la dualidad entre oscuridad y dulzura. A través de prendas que fusionan lo delicado con lo caótico, la marca invita a reflexionar sobre la identidad, la libertad de expresar ideales sin silencios. Cada diseño es un reflejo donde se celebra la diferencia, la sensibilidad y el pensamiento crítico.',
    },
    {
        id: 'vision',
        title: 'Visión',
        text: 'Convertirse en una marca referente en moda alternativa y expresiva, reconocida por transformar la oscuridad en belleza y ofrecer un espacio de autenticidad para quienes buscan vestirse de acuerdo con sus emociones e ideales. Perle Noire inspira nuevas formas de mirar la moda como un lenguaje poético y rebelde, donde cada detalle sea un manifiesto de lo profundamente personal.',
    },
    {
        id: 'propuesta',
        title: 'Propuesta de Valor',
        text: 'Perle Noire ofrece una moda que transforma la oscuridad en belleza y la autenticidad en fuerza. Cada prenda es una extensión emocional, diseñada para quienes se atreven a mostrarse tal como son, sin ocultar sus contrastes. La marca combina estética alternativa con sensibilidad artesanal, integrando detalles simbólicos, texturas envolventes y una narrativa visual que celebra la dulzura dentro de la penumbra.',
    },
];

const blockVariants = stagger({ y: 20 });

export default function About() {
    // null mientras no exista raw/sobre-mi.jpg (ver scripts/optimize-images.mjs)
    const portrait = getPortrait();

    return (
        <section id="sobre-mi" className="about section">
            <div className="section__container">
                <div className="about__content">
                    <m.div
                        className="about__image-wrapper"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-20px' }}
                        transition={{ duration: 0.7, ease: EASE }}
                    >
                        {portrait ? (
                            <ProgressiveImage
                                src={portrait.src}
                                srcSet={portrait.srcSet}
                                avifSrcSet={portrait.avifSrcSet}
                                sizes="(max-width: 768px) 90vw, 400px"
                                tinySrc={portrait.tiny}
                                width={portrait.width}
                                height={portrait.height}
                                alt="Retrato de la diseñadora de Perle Noire"
                                className="about__image"
                            />
                        ) : (
                            <div className="about__image-placeholder">
                                <svg
                                    className="about__image-placeholder-icon"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1"
                                >
                                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                                    <circle cx="12" cy="7" r="4" />
                                </svg>
                            </div>
                        )}
                    </m.div>

                    <m.div
                        className="about__text"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-20px' }}
                        transition={{ duration: 0.7, delay: 0.15, ease: EASE }}
                    >
                        <h2 className="about__heading">Nuestra Esencia</h2>
                        <div className="about__gold-line" />

                        <div className="about__blocks">
                            {sections.map((section, i) => (
                                <m.div
                                    key={section.id}
                                    className="about__block"
                                    custom={i}
                                    variants={blockVariants}
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: true, margin: '-20px' }}
                                >
                                    <h3 className="about__block-title">{section.title}</h3>
                                    <p className="about__paragraph">{section.text}</p>
                                </m.div>
                            ))}
                        </div>

                        <m.p
                            className="about__closing"
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4, duration: 0.7 }}
                        >
                            Más que vestir, Perle Noire invita a habitar la propia identidad,
                            a convertir lo oculto en arte y la vulnerabilidad en poder.
                        </m.p>
                    </m.div>
                </div>
            </div>
        </section>
    );
}
