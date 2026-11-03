import { m } from 'framer-motion';
import { EASE } from '../lib/motion';
import { CONTACT_EMAIL, INSTAGRAM_HANDLE, INSTAGRAM_URL } from '../lib/constants';
import './Contact.css';

const InstagramIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
);

const MailIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect width="20" height="16" x="2" y="4" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
);

const MapPinIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
    </svg>
);

export default function Contact() {
    return (
        <section id="contacto" className="contact section">
            <div className="section__container">
                <m.h2
                    className="section__title"
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-20px' }}
                    transition={{ duration: 0.6, ease: EASE }}
                >
                    Contacto
                </m.h2>
                <div className="divider" />
                <m.p
                    className="section__subtitle"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.15, ease: EASE }}
                >
                    ¿Te atreves a mostrarte tal como eres?
                </m.p>

                <m.div
                    className="contact__content"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-20px' }}
                    transition={{ duration: 0.6, delay: 0.2, ease: EASE }}
                >
                    <div className="contact__info">
                        <a
                            href={`mailto:${CONTACT_EMAIL}`}
                            className="contact__item contact__item--link"
                        >
                            <div className="contact__icon"><MailIcon /></div>
                            <span className="contact__label">Email</span>
                            <span className="contact__value">{CONTACT_EMAIL}</span>
                        </a>

                        <div className="contact__item">
                            <div className="contact__icon"><MapPinIcon /></div>
                            <span className="contact__label">Ubicación</span>
                            <span className="contact__value">Santiago, Chile</span>
                        </div>

                        <a
                            href={INSTAGRAM_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="contact__item contact__item--link"
                        >
                            <div className="contact__icon"><InstagramIcon /></div>
                            <span className="contact__label">Instagram</span>
                            <span className="contact__value">{INSTAGRAM_HANDLE}</span>
                        </a>
                    </div>

                    <div className="contact__cta">
                        <p className="contact__cta-text">
                            Abierta a colaboraciones, encargos personalizados y nuevas formas
                            de transformar la oscuridad en belleza. Si buscas moda que sea
                            un manifiesto de lo profundamente personal, hablemos.
                        </p>
                        <m.a
                            href={`mailto:${CONTACT_EMAIL}`}
                            className="contact__button"
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            Escríbeme →
                        </m.a>
                    </div>

                    <div className="contact__socials">
                        <a
                            href={INSTAGRAM_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="contact__social-link"
                            aria-label={`Instagram ${INSTAGRAM_HANDLE}`}
                            title={`Instagram ${INSTAGRAM_HANDLE}`}
                        >
                            <InstagramIcon />
                        </a>
                    </div>
                </m.div>
            </div>
        </section>
    );
}
