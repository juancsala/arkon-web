import { ArrowDown, ChevronRight } from 'lucide-react';
import './Hero.css';

export default function Hero() {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="hero">
      {/* Background image */}
      <div className="hero__bg">
        <img
          src="/assets/brand/hero-construction.jpg"
          alt="Obra de construcción ARKON"
          className="hero__bg-img"
        />
        <div className="hero__overlay" />
        {/* Subtle grid overlay */}
        <div className="hero__grid-overlay" />
      </div>

      {/* Content */}
      <div className="hero__content container">
        <div className="hero__text">
          <span className="label fade-up">Monterrey, Nuevo León · Desde 2021</span>

          <h1 className="display-xl fade-up fade-up-delay-1">
            Donde la ingeniería<br />
            <em>encuentra el carácter.</em>
          </h1>

          <p className="body-lg hero__sub fade-up fade-up-delay-2">
            Construcción residencial y comercial de alto estándar.<br />
            Proyectos que perduran, entregas que cumplen.
          </p>

          <div className="hero__actions fade-up fade-up-delay-3">
            <button
              className="btn btn-primary"
              onClick={() => scrollTo('#proyectos')}
            >
              Ver Proyectos
              <ChevronRight size={16} />
            </button>
            <button
              className="btn btn-outline"
              onClick={() => scrollTo('#contacto')}
            >
              Contáctanos
            </button>
          </div>
        </div>

        {/* Stats bar */}
        <div className="hero__stats fade-up fade-up-delay-4">
          <div className="hero__stat">
            <span className="hero__stat-number">+40</span>
            <span className="hero__stat-label">Proyectos completados</span>
          </div>
          <div className="hero__stat-divider" />
          <div className="hero__stat">
            <span className="hero__stat-number">3+</span>
            <span className="hero__stat-label">Años de operación</span>
          </div>
          <div className="hero__stat-divider" />
          <div className="hero__stat">
            <span className="hero__stat-number">100%</span>
            <span className="hero__stat-label">Compromiso de entrega</span>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        className="hero__scroll"
        onClick={() => scrollTo('#nosotros')}
        aria-label="Scroll down"
      >
        <ArrowDown size={18} strokeWidth={1.5} />
      </button>
    </section>
  );
}
