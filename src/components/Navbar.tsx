import { useEffect, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { BRAND } from '../data/content';

const NAV_ITEMS = [
  { label: 'Filosofía', href: '#filosofia' },
  { label: 'Redes', href: '#redes' },
  { label: 'Contenido', href: '#contenido' },
  { label: 'Publicidad', href: '#publicidad' },
  { label: 'Web', href: '#web' },
  { label: 'Clientes', href: '#clientes' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className={`navbar ${scrolled || menuOpen ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a
          href="#inicio"
          className="brand-mark brand-mark--nav"
          aria-label="mmm. Inicio"
          onClick={() => setMenuOpen(false)}
        >
          {BRAND.name}
          <span className="brand-mark__dot">.</span>
        </a>

        <nav className="navbar__links" aria-label="Navegación principal">
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href} className="navbar__link">
              {item.label}
            </a>
          ))}
          <a href="#contacto" className="navbar__cta">
            Escribime <ArrowRight size={15} />
          </a>
        </nav>

        <button
          type="button"
          className="navbar__menu-btn"
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          className="mobile-menu"
          aria-label="Menú móvil"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="mobile-menu__link"
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contacto"
            className="navbar__cta mobile-menu__cta"
            onClick={() => setMenuOpen(false)}
          >
            Escribime <ArrowRight size={15} />
          </a>
        </nav>
      )}
    </header>
  );
}
