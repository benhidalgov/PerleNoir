import { useParams, Link } from 'react-router-dom';
import { useCallback, useState } from 'react';
import { AnimatePresence, m } from 'framer-motion';
import { EASE } from '../lib/motion';
import { getCollectionBySlug } from '../data/collections';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { RedStripe } from '../components/LaceDivider';
import ProgressiveImage from '../components/ProgressiveImage';
import SystemsCarousel from '../components/SystemsCarousel';
import Lightbox from '../components/Lightbox';
import { usePageMeta } from '../lib/meta';
import AmuletoMark from '../components/AmuletoMark';
import './CollectionDetail.css';

export default function CollectionDetail() {
  const { slug } = useParams();
  const collection = getCollectionBySlug(slug);

  // Ficha del look: los datos técnicos viven en la colección.
  const lookMeta = {
    techniques: collection?.details?.find((item) => item.label === 'Técnicas')?.value,
    materials: collection?.details?.find((item) => item.label === 'Materiales')?.value,
  };

  // Título y metadatos propios de la colección
  usePageMeta(
    collection
      ? {
          title: collection.title,
          description: collection.subtitle
            ? `${collection.title} — ${collection.subtitle}`
            : collection.description,
          canonical: `/coleccion/${collection.slug}`,
          image: collection.coverImage,
          url: `/coleccion/${collection.slug}`,
        }
      : {
          title: 'Colección no encontrada',
        }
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
      <div inert={lightboxIndex !== null ? true : undefined}>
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
              /* La misma firma que el cursor, apareciendo forma por forma. */
              <AmuletoMark className="amuleto-mark amuleto-mark--stagger" />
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

        {/* Sistemas modulares: una tarjeta por sistema, foto + copy */}
        {collection.systems && collection.systems.length > 0 && (
          <section className="collection-systems">
            <m.h2
              className="collection-systems__title"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              Sistemas modulares
            </m.h2>

            {/* Detalles de sistema: fotos que antes vivían en la galería. */}
            {collection.systemsGallery && collection.systemsGallery.length > 0 && (
              <SystemsCarousel images={collection.systemsGallery} />
            )}

            <div className="collection-systems__grid">
              {collection.systems.map((system, i) =>
                system.image ? (
                  <m.article
                    key={system.title}
                    className="collection-systems__item"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ delay: i * 0.12, duration: 0.6 }}
                  >
                    <ProgressiveImage
                      src={system.image.src}
                      srcSet={system.image.srcSet}
                      avifSrcSet={system.image.avifSrcSet}
                      sizes="(max-width: 768px) 100vw, 460px"
                      tinySrc={system.image.tiny}
                      width={system.image.width}
                      height={system.image.height}
                      alt={system.image.alt}
                      className="collection-systems__image"
                    />
                    <div className="collection-systems__body">
                      <h3 className="collection-systems__name">{system.title}</h3>
                      {system.description.map((paragraph) => (
                        <p key={paragraph.slice(0, 40)} className="collection-systems__text">
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </m.article>
                ) : null
              )}
            </div>
          </section>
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
                  <span className="collection-gallery__index" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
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
      </div>

      <AnimatePresence>
        {lightboxIndex !== null && collection.images[lightboxIndex] && (
          <Lightbox
            key="lightbox"
            images={collection.images}
            index={lightboxIndex}
            meta={lookMeta}
            onClose={closeLightbox}
            onStep={stepLightbox}
          />
        )}
      </AnimatePresence>
    </>
  );
}
