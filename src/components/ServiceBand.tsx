import { useState } from 'react';
import { ArrowRight, ExternalLink, MessageCircle, Plus } from 'lucide-react';
import { buildWhatsAppUrl, type ServiceBandData } from '../data/content';

interface ServiceBandProps {
  band: ServiceBandData;
}

export function ServiceBand({ band }: ServiceBandProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleItem = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  const defaultGreeting =
    band.whatsappGreeting ?? 'Hola Mica! Me interesa consultar por:';

  return (
    <section
      id={band.id}
      className={`service-band service-band--${band.theme}`}
      aria-labelledby={`heading-${band.id}`}
    >
      <div className="container">
        <div className="service-band__header">
          <h2
            id={`heading-${band.id}`}
            className={`service-band__eyebrow ${
              band.accentEyebrow ? 'service-band__eyebrow--accent' : ''
            }`}
          >
            {band.eyebrowHref ? (
              <a
                href={band.eyebrowHref}
                target="_blank"
                rel="noreferrer"
                className="service-band__eyebrow-link"
              >
                {band.eyebrow}
              </a>
            ) : (
              band.eyebrow
            )}
          </h2>
          <span className="service-band__hint">Tocá un ítem para ver detalle</span>
        </div>

        <ul className="service-list">
          {band.items.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `${band.id}-panel-${idx}`;

            return (
              <li
                key={item.number}
                className={`service-row ${isOpen ? 'service-row--open' : ''}`}
              >
                <button
                  type="button"
                  className="service-row__trigger"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(idx)}
                >
                  <span className="service-row__number">{item.number}</span>
                  <span className="service-row__title">{item.title}</span>
                  <span className="service-row__icon" aria-hidden="true">
                    <Plus size={20} strokeWidth={2.4} />
                  </span>
                </button>

                <div id={panelId} className="service-row__panel" role="region">
                  <div className="service-row__panel-inner">
                    <div className="service-row__body">
                      <p className="service-row__desc">{item.description}</p>
                      <a
                        href={buildWhatsAppUrl(
                          `${defaultGreeting} ${item.whatsappTopic}.`,
                          band.whatsappNumber
                        )}
                        target="_blank"
                        rel="noreferrer"
                        className="service-row__cta"
                      >
                        Consultar por este servicio <ArrowRight size={15} />
                      </a>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        {band.footerActions && (
          <div className="service-band__footer">
            <a
              href={buildWhatsAppUrl(
                band.footerActions.whatsappGreeting,
                band.footerActions.whatsappNumber
              )}
              target="_blank"
              rel="noreferrer"
              className="btn btn--olive service-band__footer-btn"
            >
              <MessageCircle size={17} />
              WhatsApp Web · {band.footerActions.whatsappDisplay}
            </a>
            <a
              href={band.footerActions.portfolioUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn--outline-olive service-band__footer-btn"
            >
              {band.footerActions.portfolioLabel}
              <ExternalLink size={16} />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
