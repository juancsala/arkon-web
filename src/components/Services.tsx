import { Home, Building2, Hammer, Wrench, ClipboardList, Layers } from 'lucide-react';
import './Services.css';

const SERVICES = [
  {
    icon: Home,
    title: 'Construcción Residencial',
    desc: 'Diseño y construcción de casas, residencias y desarrollos habitacionales. Desde el proyecto ejecutivo hasta la entrega de llaves.',
    detail: 'San Pedro · Cumbres · Valle · Carretera Nacional',
  },
  {
    icon: Building2,
    title: 'Construcción Comercial',
    desc: 'Plazas comerciales, locales, edificios de uso mixto y espacios corporativos. Construimos para negocios que exigen calidad.',
    detail: 'Monterrey · Apodaca · San Nicolás · Santa Catarina',
  },
  {
    icon: Hammer,
    title: 'Remodelación',
    desc: 'Transformación integral de espacios residenciales y comerciales. Reformas estructurales, acabados premium y gestión total del proyecto.',
    detail: 'Intervenciones desde 80 m² hasta proyectos completos',
  },
  {
    icon: Wrench,
    title: 'Ingeniería Civil',
    desc: 'Soluciones técnicas en infraestructura, cimentaciones especiales, obras de contención y trabajos civiles de alta complejidad.',
    detail: 'Cálculo estructural · Topografía · Estudios de suelo',
  },
  {
    icon: ClipboardList,
    title: 'Supervisión de Obra',
    desc: 'Gestión y control de proyectos de terceros. Garantizamos que la ejecución respete el diseño, el presupuesto y los tiempos.',
    detail: 'Informes semanales · Control de calidad · Seguimiento técnico',
  },
  {
    icon: Layers,
    title: 'Soluciones Estructurales',
    desc: 'Reforzamiento, ampliaciones y correcciones estructurales. Diagnóstico técnico y ejecución certificada bajo normativa local.',
    detail: 'Dictámenes técnicos · Refuerzo en concreto y acero',
  },
];

export default function Services() {
  return (
    <section id="servicios" className="services section section--dark">
      <div className="container">
        <div className="section-header services__header">
          <span className="label">Lo que hacemos</span>
          <div className="gold-line" />
          <h2 className="display-lg text-white services__title">
            Servicios especializados<br />para cada etapa del proyecto.
          </h2>
          <p className="body-lg services__sub">
            Desde la conceptualización hasta la entrega final, ofrecemos un servicio integral<br />
            sin intermediarios y con responsabilidad técnica directa.
          </p>
        </div>

        <div className="services__grid">
          {SERVICES.map((service, i) => {
            const Icon = service.icon;
            return (
              <div key={i} className="service-card">
                <div className="service-card__icon-wrap">
                  <Icon size={22} strokeWidth={1.5} className="service-card__icon" />
                </div>
                <h3 className="service-card__title">{service.title}</h3>
                <p className="service-card__desc">{service.desc}</p>
                <span className="service-card__detail">{service.detail}</span>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="services__cta-row">
          <p className="services__cta-text">
            ¿Tienes un proyecto en mente? Cuéntanos y te preparamos una propuesta sin costo.
          </p>
          <a
            href="#contacto"
            className="btn btn-primary"
            onClick={(e) => { e.preventDefault(); document.querySelector('#contacto')?.scrollIntoView({ behavior: 'smooth' }); }}
          >
            Solicitar propuesta
          </a>
        </div>
      </div>
    </section>
  );
}
