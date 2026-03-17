import { Instagram, Linkedin, Facebook, ArrowUp } from 'lucide-react';
import './Footer.css';

const LINKS = {
  empresa: [
    { label: 'Nosotros', href: '#nosotros' },
    { label: 'Trayectoria', href: '#trayectoria' },
    { label: 'Filosofía', href: '#trayectoria' },
  ],
  servicios: [
    { label: 'Construcción Residencial', href: '#servicios' },
    { label: 'Construcción Comercial', href: '#servicios' },
    { label: 'Remodelación', href: '#servicios' },
    { label: 'Ingeniería Civil', href: '#servicios' },
    { label: 'Supervisión de Obra', href: '#servicios' },
  ],
};

const SOCIAL = [
  { icon: Instagram, label: 'Instagram', href: '#' },
  { icon: Linkedin, label: 'LinkedIn', href: '#' },
  { icon: Facebook, label: 'Facebook', href: '#' },
];

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      {/* Pre-footer CTA strip */}
      <div className="footer__strip">
        <div className="container footer__strip-inner">
          <div className="footer__strip-text">
            <h3 className="footer__strip-title">¿Listo para construir algo que importe?</h3>
            <p className="footer__strip-sub">Agenda una consulta técnica sin costo.</p>
          </div>
          <a
            href="#contacto"
            className="btn btn-primary"
            onClick={(e) => handleNav(e, '#contacto')}
          >
            Contáctanos
          </a>
        </div>
      </div>

      {/* Main footer */}
      <div className="footer__main section--dark">
        <div className="container footer__grid">
          {/* Brand column */}
          <div className="footer__brand">
            <img
              src="/assets/logos/logo-light.svg"
              alt="ARKON Construcción"
              className="footer__logo"
            />
            <p className="footer__tagline">
              Precisión. Estructura. Carácter.
            </p>
            <p className="footer__location">
              Valle Oriente, Monterrey, N.L.<br />
              contacto@arkon.mx · +52 81 2345 6789
            </p>
            <div className="footer__social">
              {SOCIAL.map(({ icon: Icon, label, href }) => (
                <a key={label} href={href} className="footer__social-link" aria-label={label}>
                  <Icon size={16} strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>

          {/* Links: Empresa */}
          <div className="footer__links-col">
            <h4 className="footer__col-title">Empresa</h4>
            <ul className="footer__link-list">
              {LINKS.empresa.map(l => (
                <li key={l.label}>
                  <a href={l.href} className="footer__link" onClick={(e) => handleNav(e, l.href)}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Links: Servicios */}
          <div className="footer__links-col">
            <h4 className="footer__col-title">Servicios</h4>
            <ul className="footer__link-list">
              {LINKS.servicios.map(l => (
                <li key={l.label}>
                  <a href={l.href} className="footer__link" onClick={(e) => handleNav(e, l.href)}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Emblem */}
          <div className="footer__emblem-col">
            <img
              src="/assets/logos/emblem.svg"
              alt="ARKON emblem"
              className="footer__emblem"
            />
          </div>
        </div>

        {/* Bottom bar */}
        <div className="container footer__bottom">
          <p className="footer__copy">
            © {new Date().getFullYear()} ARKON Construcción e Ingeniería S.A. de C.V. · Monterrey, México
            <span className="footer__copy-note"> · Sitio demo con fines de presentación</span>
          </p>
          <button className="footer__scroll-top" onClick={scrollTop} aria-label="Volver arriba">
            <ArrowUp size={16} strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </footer>
  );
}
