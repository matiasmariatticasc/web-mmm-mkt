import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { CLIENT_REVIEW_IMAGES } from '../data/content';

export function TestimonialsCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const total = CLIENT_REVIEW_IMAGES.length;

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  useEffect(() => {
    if (!lightboxOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxOpen, goPrev, goNext]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) goNext();
      else goPrev();
    }
    touchStartX.current = null;
  };

  const current = CLIENT_REVIEW_IMAGES[activeIndex];

  return (
    <>
      <div
        className="carousel"
        aria-roledescription="carousel"
        aria-label="Comentarios de clientes"
      >
        <div
          className="carousel__viewport"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div
            className="carousel__track"
            style={{ transform: `translateX(-${activeIndex * 100}%)` }}
          >
            {CLIENT_REVIEW_IMAGES.map((item) => (
              <div key={item.id} className="carousel__slide">
                <button
                  type="button"
                  className="carousel__image-btn"
                  onClick={() => setLightboxOpen(true)}
                  aria-label={`Ampliar comentario de ${item.client} (${item.business})`}
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="carousel__image"
                    loading="lazy"
                  />
                  <span className="carousel__zoom-pill" aria-hidden="true">
                    <Maximize2 size={14} /> Ampliar
                  </span>
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="carousel__controls">
          <div className="carousel__meta">
            <span className="carousel__counter">
              0{activeIndex + 1} / 0{total}
            </span>
            <span className="carousel__caption">
              {current.client} · {current.business}
            </span>
          </div>

          <div className="carousel__nav">
            <button
              type="button"
              className="carousel__arrow"
              onClick={goPrev}
              aria-label="Comentario anterior"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              className="carousel__arrow"
              onClick={goNext}
              aria-label="Siguiente comentario"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <div className="carousel__dots" role="tablist" aria-label="Elegir comentario">
          {CLIENT_REVIEW_IMAGES.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              aria-label={`Ver comentario de ${item.client}`}
              className={`carousel__dot ${idx === activeIndex ? 'carousel__dot--active' : ''}`}
              onClick={() => setActiveIndex(idx)}
            />
          ))}
        </div>
      </div>

      {lightboxOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`Comentario de ${current.client}`}
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxOpen(false);
          }}
        >
          <div className="lightbox">
            <button
              type="button"
              className="lightbox__close"
              onClick={() => setLightboxOpen(false)}
              aria-label="Cerrar vista ampliada"
            >
              <X size={20} />
            </button>

            <div className="lightbox__stage">
              <button
                type="button"
                className="lightbox__nav lightbox__nav--prev"
                onClick={goPrev}
                aria-label="Comentario anterior"
              >
                <ChevronLeft size={24} />
              </button>

              <img
                src={current.src}
                alt={current.alt}
                className="lightbox__image"
              />

              <button
                type="button"
                className="lightbox__nav lightbox__nav--next"
                onClick={goNext}
                aria-label="Siguiente comentario"
              >
                <ChevronRight size={24} />
              </button>
            </div>

            <div className="lightbox__mobile-bar">
              <button
                type="button"
                className="lightbox__mobile-btn"
                onClick={goPrev}
                aria-label="Comentario anterior"
              >
                <ChevronLeft size={20} />
              </button>
              <span className="lightbox__mobile-counter">
                0{activeIndex + 1} / 0{total} · {current.client}
              </span>
              <button
                type="button"
                className="lightbox__mobile-btn"
                onClick={goNext}
                aria-label="Siguiente comentario"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
