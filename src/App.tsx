import { ArrowDown, ArrowRight } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { ServiceBand } from './components/ServiceBand';
import { TestimonialsCarousel } from './components/TestimonialsCarousel';
import { ContactSection } from './components/ContactSection';
import { BRAND, buildWhatsAppUrl, SERVICE_BANDS } from './data/content';

export default function App() {
  return (
    <>
      <Navbar />

      <main>
        {/* Slide 1: Portada / Hero */}
        <section id="inicio" className="hero">
          <div className="container hero__content fade-up">
            <h1 className="brand-mark brand-mark--hero" aria-label="mmm.">
              {BRAND.name}
              <span className="brand-mark__dot">.</span>
            </h1>
            <p className="hero__subtitle">{BRAND.subtitle}</p>
            <p className="hero__tagline">{BRAND.tagline}</p>

            <div className="hero__actions">
              <a
                href={buildWhatsAppUrl(
                  'Hola Mica! Estuve viendo la web de mmm. y quiero consultar por sus servicios.'
                )}
                target="_blank"
                rel="noreferrer"
                className="btn btn--blush"
              >
                ¿Arrancamos? <ArrowRight size={17} />
              </a>
              <a href="#redes" className="btn btn--outline-sage">
                Ver servicios <ArrowDown size={16} />
              </a>
            </div>
          </div>

          <a href="#filosofia" className="hero__scroll" aria-label="Bajar a filosofía">
            Descubrí más <ArrowDown size={14} />
          </a>
        </section>

        {/* Slide 2: Manifiesto */}
        <section id="filosofia" className="manifesto" aria-labelledby="manifesto-heading">
          <div className="container manifesto__grid">
            <div>
              <div className="accent-dash accent-dash--blush" aria-hidden="true" />
              <h2 id="manifesto-heading" className="display-stack">
                {BRAND.manifestoLines.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </h2>
            </div>

            <p className="manifesto__note">{BRAND.manifestoNote}</p>
          </div>
        </section>

        {/* Slides 3, 4, 5 y 6: Bandas de servicios + Página Web */}
        {SERVICE_BANDS.map((band) => (
          <ServiceBand key={band.id} band={band} />
        ))}

        {/* Slide 7: Mis clientes + Carrusel */}
        <section
          id="clientes"
          className="testimonials"
          aria-labelledby="clientes-heading"
        >
          <div className="container testimonials__grid">
            <div className="testimonials__intro">
              <div className="accent-dash accent-dash--olive" aria-hidden="true" />
              <h2 id="clientes-heading" className="display-stack">
                <span>Mis clientes.</span>
                <span>Lo que dicen</span>
                <span>de mi trabajo.</span>
              </h2>
              <p className="testimonials__lead">
                Deslizá o usá las flechas para leer mensajes reales de marcas y
                emprendimientos con los que trabajamos.
              </p>
              <a
                href={buildWhatsAppUrl(
                  'Hola Mica! Estuve viendo los comentarios de tus clientes y quiero consultar para trabajar juntos.'
                )}
                target="_blank"
                rel="noreferrer"
                className="btn btn--olive"
              >
                Quiero trabajar con vos <ArrowRight size={17} />
              </a>
            </div>

            <TestimonialsCarousel />
          </div>
        </section>
      </main>

      {/* Slide 8: Contacto & Footer */}
      <ContactSection />
    </>
  );
}
