import { motion } from 'framer-motion';
import './Contact.css';

const INSTAGRAM_URL = "https://www.instagram.com/perlenoire.design?igsi=MXd5bXBmcWlzc2Zneg==";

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
                <motion.h2
                    className="section__title"
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-20px' }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                    Contacto
                </motion.h2>
                <div className="divider" />
                <motion.p
                    className="section__subtitle"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                >
                    ¿Te atreves a mostrarte tal como eres?
                </motion.p>

                <motion.div
                    className="contact__content"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-20px' }}
                    transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                >
                    <div className="contact__info">
                        <a
                            href="mailto:hola@perlenoire.com"
                            className="contact__item contact__item--link"
                        >
                            <div className="contact__icon"><MailIcon /></div>
                            <span className="contact__label">Email</span>
                            <span className="contact__value">hola@perlenoire.com</span>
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
                            <span className="contact__value">@perlenoire.design</span>
                        </a>
                    </div>

                    <div className="contact__cta">
                        <p className="contact__cta-text">
                            Abierta a colaboraciones, encargos personalizados y nuevas formas
                            de transformar la oscuridad en belleza. Si buscas moda que sea
                            un manifiesto de lo profundamente personal, hablemos.
                        </p>
                        <motion.a
                            href="mailto:Design.perlenoire@gmail.com"
                            className="contact__button"
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            Escríbeme →
                        </motion.a>
                    </div>

                    <div className="contact__socials">
                        <a
                            href={INSTAGRAM_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="contact__social-link"
                            aria-label="Instagram @perlenoire.design"
                            title="Instagram @perlenoire.design"
                        >
                            <InstagramIcon />
                        </a>
                        <a
                            href="https://pinterest.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="contact__social-link"
                            aria-label="Pinterest"
                            title="Pinterest"
                        >
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345-.09.375-.291 1.199-.334 1.357-.053.225-.174.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z" />
                            </svg>
                        </a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
