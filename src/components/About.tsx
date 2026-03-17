import { CheckCircle } from 'lucide-react';
import './About.css';

const VALUES = [
  'Rigor técnico en cada etapa del proyecto',
  'Comunicación directa y transparente con el cliente',
  'Cumplimiento de plazos y presupuestos acordados',
  'Materiales de primera calidad con proveedores certificados',
  'Supervisión continua desde cimentación hasta entrega',
];

export default function About() {
  return (
    <section id="nosotros" className="about section section--light">
      <div className="container">
        <div className="about__grid">
          {/* Image column */}
          <div className="about__image-col">
            <div className="about__image-wrap">
              <img
                src="/assets/brand/about-team.jpg"
                alt="Equipo de ingenieros ARKON revisando planos en obra"
                className="about__image"
              />
              {/* Floating stat card */}
              <div className="about__badge">
                <img
                  src="/assets/logos/emblem.svg"
                  alt="ARKON emblem"
                  className="about__badge-emblem"
                />
                <div>
                  <span className="about__badge-number">2021</span>
                  <span className="about__badge-text">Fundados en Monterrey</span>
                </div>
              </div>
            </div>
          </div>

          {/* Text column */}
          <div className="about__text-col">
            <span className="label">Sobre ARKON</span>
            <div className="gold-line" />

            <h2 className="display-lg about__title">
              Construcción que<br />
              <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>habla por sí sola.</em>
            </h2>

            <p className="body-lg about__desc">
              Somos una constructora e ingeniería civil con base en Monterrey, fundada por un equipo de ingenieros con trayectoria en proyectos residenciales, comerciales e industriales de alto estándar en la región noreste de México.
            </p>
            <p className="body-lg about__desc">
              Nacimos con un propósito claro: ofrecer a cada cliente una experiencia de construcción seria, ordenada y orientada al resultado. Sin atajos, sin ambigüedades, sin demoras injustificadas.
            </p>

            <ul className="about__values">
              {VALUES.map((value, i) => (
                <li key={i} className="about__value-item">
                  <CheckCircle size={16} className="about__value-icon" />
                  <span>{value}</span>
                </li>
              ))}
            </ul>

            <a href="#contacto" className="btn btn-outline-dark about__cta"
               onClick={(e) => { e.preventDefault(); document.querySelector('#contacto')?.scrollIntoView({ behavior: 'smooth' }); }}>
              Iniciar un proyecto
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
