import { Link } from 'react-router-dom';
import { m } from 'framer-motion';
import { EASE, stagger } from '../lib/motion';
import { getCollections } from '../data/collections';
import ProgressiveImage from './ProgressiveImage';
import PanChangKnot from './PanChangKnot';
import './Projects.css';

const collections = getCollections();
const isFeatured = collections.length <= 2;

const cardVariants = stagger({ y: 24 });

export default function Projects() {
  return (
    <section id="colecciones" className="projects section">
      <div className="section__container">
        <m.h2
          className="section__title"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-20px' }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          Colecciones
        </m.h2>
        <div className="divider" />
        <m.p
          className="section__subtitle"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15, ease: EASE }}
        >
          Donde lo oculto se viste de belleza y la moda se convierte en libertad
        </m.p>

        <div className={`projects__grid ${isFeatured ? 'projects__grid--featured' : ''}`}>
          {collections.map((collection, i) => (
            <m.div
              key={collection.id}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-20px' }}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.3, ease: EASE }}
              className={isFeatured ? 'projects__featured-wrapper' : ''}
            >
              <Link
                to={`/coleccion/${collection.slug}`}
                className={`project-card ${isFeatured ? 'project-card--featured' : ''}`}
              >
                {collection.coverImage ? (
                  <ProgressiveImage
                    src={collection.coverImage}
                    srcSet={collection.coverImageSrcSet}
                    avifSrcSet={collection.coverImageAvifSrcSet}
                    sizes={
                      isFeatured
                        ? '(max-width: 900px) 100vw, 900px'
                        : '(max-width: 600px) 100vw, (max-width: 1024px) 50vw, 380px'
                    }
                    tinySrc={collection.coverImageTiny}
                    width={collection.coverWidth}
                    height={collection.coverHeight}
                    alt={collection.title}
                    className="project-card__image"
                  />
                ) : (
                  <div
                    className={`project-card__image project-card__image--placeholder${
                      collection.theme ? ` project-card__image--${collection.theme}` : ''
                    }`}
                    // Sin tema propio, el gradiente de reserva es de la casa
                    style={
                      collection.theme
                        ? undefined
                        : {
                            background: `linear-gradient(${135 + i * 20}deg, var(--color-burgundy-dark) 0%, var(--color-burgundy) ${40 + i * 10}%, var(--color-burgundy-light) 100%)`,
                          }
                    }
                  >
                    {/* Amuleto aún no tiene fotos: el nudo es su imagen. */}
                    {collection.theme === 'amuleto' && (
                      <PanChangKnot className="project-card__knot" />
                    )}
                  </div>
                )}
                <div className={`project-card__overlay ${isFeatured ? 'project-card__overlay--visible' : ''}`}>
                  <span className="project-card__tag">{collection.tag}</span>
                  <h3 className="project-card__title">{collection.title}</h3>
                  <p className="project-card__description">{collection.subtitle}</p>
                  <span className="project-card__cta">Explorar colección →</span>
                </div>
              </Link>
            </m.div>
          ))}
        </div>
      </div>
    </section>
  );
}
