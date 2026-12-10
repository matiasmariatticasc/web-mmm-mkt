import { useState } from 'react';
import {
  ArrowRight,
  Check,
  Copy,
  Instagram,
  Mail,
  MessageCircle,
} from 'lucide-react';
import { BRAND, buildWhatsAppUrl, INQUIRY_OPTIONS } from '../data/content';

export function ContactSection() {
  const [selectedService, setSelectedService] = useState(INQUIRY_OPTIONS[0]);
  const [brandName, setBrandName] = useState('');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Fallback silencioso si el navegador restringe el portapapeles
    }
  };

  const inquiryMessage = brandName.trim()
    ? `Hola Mica! Soy de ${brandName.trim()} y me interesa consultar por: ${selectedService}.`
    : `Hola Mica! Estuve viendo la web de mmm. y me interesa consultar por: ${selectedService}.`;

  return (
    <footer id="contacto" className="contact">
      <div className="container">
        <div className="contact__grid">
          <div>
            <div className="brand-mark brand-mark--footer">
              {BRAND.name}
              <span className="brand-mark__dot">.</span>
            </div>
            <p className="contact__subtitle">{BRAND.subtitle}</p>

            <h2 className="contact__heading">{BRAND.contactHeading}</h2>

            <ul className="contact-links">
              <li className="contact-link-row">
                <a
                  href={buildWhatsAppUrl('Hola Mica! Quiero hacerte una consulta.')}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-link-row__main"
                >
                  <MessageCircle size={20} color="#B2BC92" />
                  <span>
                    <span className="contact-link-row__label">WhatsApp</span>
                    <span className="contact-link-row__value">
                      {BRAND.whatsappDisplay}
                    </span>
                  </span>
                </a>
                <button
                  type="button"
                  className="copy-btn"
                  onClick={() => handleCopy('wa', BRAND.whatsappCopyValue)}
                >
                  {copiedKey === 'wa' ? (
                    <>
                      <Check size={13} /> Copiado
                    </>
                  ) : (
                    <>
                      <Copy size={13} /> Copiar
                    </>
                  )}
                </button>
              </li>

              <li className="contact-link-row">
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-link-row__main"
                >
                  <Instagram size={20} color="#B2BC92" />
                  <span>
                    <span className="contact-link-row__label">Instagram</span>
                    <span className="contact-link-row__value">
                      {BRAND.instagramHandle}
                    </span>
                  </span>
                </a>
                <button
                  type="button"
                  className="copy-btn"
                  onClick={() => handleCopy('ig', BRAND.instagramHandle)}
                >
                  {copiedKey === 'ig' ? (
                    <>
                      <Check size={13} /> Copiado
                    </>
                  ) : (
                    <>
                      <Copy size={13} /> Copiar
                    </>
                  )}
                </button>
              </li>

              <li className="contact-link-row">
                <a
                  href={`mailto:${BRAND.email}`}
                  className="contact-link-row__main"
                >
                  <Mail size={20} color="#B2BC92" />
                  <span>
                    <span className="contact-link-row__label">Mail</span>
                    <span className="contact-link-row__value">{BRAND.email}</span>
                  </span>
                </a>
                <button
                  type="button"
                  className="copy-btn"
                  onClick={() => handleCopy('mail', BRAND.email)}
                >
                  {copiedKey === 'mail' ? (
                    <>
                      <Check size={13} /> Copiado
                    </>
                  ) : (
                    <>
                      <Copy size={13} /> Copiar
                    </>
                  )}
                </button>
              </li>
            </ul>
          </div>

          <div className="inquiry-card">
            <h3 className="inquiry-card__title">Armá tu consulta rápida</h3>
            <p className="inquiry-card__sub">
              Elegí qué servicio te interesa y abrimos WhatsApp con el mensaje
              listo.
            </p>

            <div className="chip-group" role="radiogroup" aria-label="Servicio">
              {INQUIRY_OPTIONS.map((option) => {
                const active = selectedService === option;
                return (
                  <button
                    key={option}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    className={`chip ${active ? 'chip--active' : ''}`}
                    onClick={() => setSelectedService(option)}
                  >
                    {option}
                  </button>
                );
              })}
            </div>

            <div className="inquiry-field">
              <label htmlFor="brand-input">Tu marca o emprendimiento (opcional)</label>
              <input
                id="brand-input"
                type="text"
                placeholder="Ej. Estudio Norte, Café Local..."
                value={brandName}
                onChange={(e) => setBrandName(e.target.value)}
              />
            </div>

            <a
              href={buildWhatsAppUrl(inquiryMessage)}
              target="_blank"
              rel="noreferrer"
              className="btn btn--blush"
            >
              Enviar por WhatsApp <ArrowRight size={17} />
            </a>
          </div>
        </div>

        <div className="footer-bar">
          <span>
            © {new Date().getFullYear()} {BRAND.name}. {BRAND.subtitle}
          </span>
        </div>
      </div>
    </footer>
  );
}
