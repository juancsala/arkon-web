import { Linkedin, Instagram } from 'lucide-react';
import './Founder.css';

export default function Founder() {
  return (
    <section className="founder section section--light">
      <div className="container">
        <div className="founder__grid">
          {/* Image */}
          <div className="founder__image-col">
            <div className="founder__image-wrap">
              <img
                src="/assets/team/founder.jpg"
                alt="Ing. Roberto Garza Vega — Director y co-fundador de ARKON"
                className="founder__image"
              />
              <div className="founder__image-accent" />
            </div>
          </div>

          {/* Text */}
          <div className="founder__text-col">
            <span className="label">Quién lidera ARKON</span>
            <div className="gold-line" />

            <blockquote className="founder__quote">
              "Soy ingeniero porque me apasiona construir cosas que duran. Fundé ARKON porque quería hacerlo con los más altos estándares, sin concesiones."
            </blockquote>

            <div className="founder__info">
              <h2 className="founder__name display-md">Ing. Roberto Garza Vega</h2>
              <span className="founder__role">Director General y Co-Fundador</span>
            </div>

            <div className="founder__bio">
              <p>
                Ingeniero Civil egresado del ITESM Campus Monterrey con maestría en Gestión de Proyectos de Construcción por la Universidad de Texas en Austin. Cuenta con más de 18 años de experiencia en proyectos residenciales, comerciales e industriales en el noreste de México.
              </p>
              <p>
                Antes de fundar ARKON en 2021, Roberto lideró equipos de obra en empresas constructoras de primer nivel, donde desarrolló una metodología propia de control de calidad y gestión de plazos. Su enfoque combina el rigor técnico con una comunicación directa y sin rodeos con los clientes.
              </p>
              <p>
                Su filosofía de trabajo es simple: <em>"Si no puedes explicarle a tu cliente exactamente qué pasa en su obra hoy, algo está fallando."</em>
              </p>
            </div>

            <div className="founder__credentials">
              <div className="founder__credential">
                <span className="founder__credential-number">18+</span>
                <span className="founder__credential-label">Años de experiencia</span>
              </div>
              <div className="founder__credential">
                <span className="founder__credential-number">ITESM</span>
                <span className="founder__credential-label">Ingeniería Civil</span>
              </div>
              <div className="founder__credential">
                <span className="founder__credential-number">UT Austin</span>
                <span className="founder__credential-label">MSc Gestión de Proyectos</span>
              </div>
            </div>

            <div className="founder__social">
              <a href="#" className="founder__social-link" aria-label="LinkedIn de Roberto Garza">
                <Linkedin size={16} strokeWidth={1.5} />
                <span>LinkedIn</span>
              </a>
              <a href="#" className="founder__social-link" aria-label="Instagram de ARKON">
                <Instagram size={16} strokeWidth={1.5} />
                <span>Instagram</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
