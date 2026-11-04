import { useParams, Link } from 'react-router-dom';
import { useCallback, useState } from 'react';
import { AnimatePresence, m } from 'framer-motion';
import { EASE } from '../lib/motion';
import { getCollectionBySlug } from '../data/collections';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { RedStripe } from '../components/LaceDivider';
import ProgressiveImage from '../components/ProgressiveImage';
import Lightbox from '../components/Lightbox';
import { usePageMeta } from '../lib/meta';
import './CollectionDetail.css';

export default function CollectionDetail() {
  const { slug } = useParams();
  const collection = getCollectionBySlug(slug);

  // Título y descripción propios de la colección (Google ejecuta el JS)
  usePageMeta(
    collection ? collection.title : 'Colección no encontrada',
    collection ? `${collection.title} — ${collection.subtitle}` : undefined
  );

  // Visor de imágenes: null = cerrado
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const stepLightbox = useCallback(
    (delta) => {
      setLightboxIndex((current) => {
        if (current === null) return current;
        const total = collection?.images?.length ?? 0;
        if (!total) return null;
        return (current + delta + total) % total;
      });
    },
    [collection]
  );

  if (!collection) {
    return (
      <>
        <Navbar />
        <main
          id="contenido"
          tabIndex={-1}
          className="collection-detail"
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        >
          <div style={{ textAlign: 'center' }}>
            <h1 style={{ color: 'var(--color-offwhite)', fontFamily: 'var(--font-heading)', fontSize: '2rem' }}>
              Colección no encontrada
            </h1>
            <Link to="/" style={{ color: 'var(--color-red-text)', marginTop: '1rem', display: 'block' }}>
              ← Volver al inicio
            </Link>
          </div>
        </main>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main
        id="contenido"
        tabIndex={-1}
        className={`collection-detail${collection.theme ? ` collection-detail--${collection.theme}` : ''}`}
      >
        {/* Hero Banner */}
        <section className="collection-hero">
          <m.div
            className="collection-hero__content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <Link to="/#colecciones" className="collection-hero__back">
              ← Volver a Colecciones
            </Link>

            <m.span
              className="collection-hero__tag"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              {collection.tag}
            </m.span>

            <m.h1
              className="collection-hero__title"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              {collection.title}
            </m.h1>

            <m.p
              className="collection-hero__subtitle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              {collection.subtitle}
            </m.p>

            {collection.theme === 'amuleto' && (
              /* La misma firma que el cursor, dibujándose al entrar.
                 pathLength="1" por path: permite stroke-dasharray: 1 sin
                 medir longitudes. Solo Amuleto; el resto no lo ve. */
              <svg
                className="amuleto-knot"
                viewBox="0 0 40 40"
                width="54"
                height="54"
                aria-hidden="true"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <g strokeWidth="1.3" className="amuleto-knot__frame">
                  <path pathLength="1" d="M 17.17,7.83 C 15.6,4.4 17.6,1.8 20,1.8 C 22.4,1.8 24.4,4.4 22.83,7.83" />
                  <path pathLength="1" d="M 26.17,11.17 C 29.6,9.6 32.2,11.6 32.2,14 C 32.2,16.4 29.6,18.4 26.17,16.83" />
                  <path pathLength="1" d="M 22.83,20.17 C 24.4,23.6 22.4,26.2 20,26.2 C 17.6,26.2 15.6,23.6 17.17,20.17" />
                  <path pathLength="1" d="M 13.83,16.83 C 10.4,18.4 7.8,16.4 7.8,14 C 7.8,11.6 10.4,9.6 13.83,11.17" />
                  <path pathLength="1" d="M 22.83,7.83 L 26.17,11.17" />
                  <path pathLength="1" d="M 26.17,16.83 L 22.83,20.17" />
                  <path pathLength="1" d="M 17.17,20.17 L 13.83,16.83" />
                  <path pathLength="1" d="M 13.83,11.17 L 17.17,7.83" />
                </g>
                <g strokeWidth="1.1" className="amuleto-knot__weave">
                  <path pathLength="1" d="M 17,8 L 21.94,12.94 M 24.06,15.06 L 26,17" />
                  <path pathLength="1" d="M 14,11 L 15.94,12.94 M 18.06,15.06 L 23,20" />
                  <path pathLength="1" d="M 23,8 L 21.06,9.94 M 18.94,12.06 L 14,17" />
                  <path pathLength="1" d="M 26,11 L 21.06,15.94 M 18.94,18.06 L 17,20" />
                </g>
                <g strokeWidth="1.2" className="amuleto-knot__tassel">
                  <path pathLength="1" d="M 20,26.2 V 31" />
                  <path pathLength="1" strokeWidth="1" d="M 20,31 L 17.4,35.6 M 20,31 V 36.2 M 20,31 L 22.6,35.6" />
                </g>
              </svg>
            )}

            <m.div
              className="collection-hero__divider"
              initial={{ width: 0 }}
              animate={{ width: 60 }}
              transition={{ delay: 0.7, duration: 0.6 }}
            />
          </m.div>
        </section>

        {/* Description */}
        <m.section
          className="collection-description"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="collection-description__text">
            {collection.description}
          </p>
          <div className="collection-description__ornament">
            <div className="collection-description__ornament-line" />
            <div className="collection-description__ornament-diamond" />
            <div className="collection-description__ornament-line" />
          </div>
        </m.section>

        {/* Details / Metadata */}
        {collection.details && collection.details.length > 0 && (
          <m.div
            className="collection-details"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {collection.details.map((detail, i) => (
              <m.div
                key={detail.label}
                className="collection-detail-item"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <span className="collection-detail-item__label">{detail.label}</span>
                <span className="collection-detail-item__value">{detail.value}</span>
              </m.div>
            ))}
          </m.div>
        )}

        {/* Gallery */}
        <section className="collection-gallery">
          <m.h2
            className="collection-gallery__title"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Galería
          </m.h2>

          <div className="collection-gallery__grid">
            {collection.images && collection.images.length > 0 ? (
              collection.images.map((image, i) => (
                <m.figure
                  key={image.src}
                  className="collection-gallery__item"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ delay: i * 0.08, duration: 0.6 }}
                >
                  <button
                    type="button"
                    className="collection-gallery__open"
                    onClick={(event) => {
                      // Enfocar el disparador deja el foco listo para volver al cerrar
                      event.currentTarget.focus();
                      setLightboxIndex(i);
                    }}
                    aria-label={`Ampliar imagen: ${image.alt}`}
                  >
                    <ProgressiveImage
                      src={image.src}
                      srcSet={image.srcSet}
                      avifSrcSet={image.avifSrcSet}
                      sizes="(max-width: 480px) 100vw, (max-width: 768px) 50vw, 380px"
                      tinySrc={image.tiny}
                      width={image.width}
                      height={image.height}
                      alt={image.alt}
                    />
                  </button>
                  {image.caption && (
                    <m.figcaption className="collection-gallery__caption">
                      {image.caption}
                    </m.figcaption>
                  )}
                </m.figure>
              ))
            ) : (
              <div className="collection-gallery__empty">
                <p>Próximamente — imágenes de la colección</p>
              </div>
            )}
          </div>
        </section>

        {/* Créditos */}
        {collection.credits && collection.credits.length > 0 && (
          <m.section
            className="collection-credits"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="collection-credits__title">Créditos</h2>
            <dl className="collection-credits__list">
              {collection.credits.map((credit) => (
                <div className="collection-credits__item" key={credit.label}>
                  <dt className="collection-credits__label">{credit.label}</dt>
                  <dd className="collection-credits__value">{credit.value}</dd>
                </div>
              ))}
            </dl>
          </m.section>
        )}
      </main>

      <RedStripe />
      <Footer />

      <AnimatePresence>
        {lightboxIndex !== null && collection.images[lightboxIndex] && (
          <Lightbox
            key="lightbox"
            images={collection.images}
            index={lightboxIndex}
            onClose={closeLightbox}
            onStep={stepLightbox}
          />
        )}
      </AnimatePresence>
    </>
  );
}
