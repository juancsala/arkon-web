import { Target, MessageSquare, Timer, SlidersHorizontal, ShieldCheck, UsersRound } from 'lucide-react';
import './Differentiators.css';

const DIFFS = [
  {
    icon: ShieldCheck,
    title: 'Rigor técnico sin excepciones',
    desc: 'Cada proyecto arranca con un expediente técnico completo: memorias de cálculo, especificaciones de materiales, cronograma detallado y plan de supervisión. No hay improvisación.',
  },
  {
    icon: MessageSquare,
    title: 'Comunicación directa y constante',
    desc: 'Un punto de contacto único por proyecto. Informes semanales de avance, fotografías de obra y reuniones de seguimiento programadas. Siempre sabes qué pasa en tu obra.',
  },
  {
    icon: Timer,
    title: 'Respeto absoluto a los plazos',
    desc: 'Cumplimos lo que firmamos. Gestionamos los imprevistos con anticipación y contamos con proveedores y subcontratistas comprometidos con nuestros tiempos.',
  },
  {
    icon: SlidersHorizontal,
    title: 'Soluciones a la medida',
    desc: 'No trabajamos con paquetes fijos. Cada proyecto se diseña desde cero según las necesidades del cliente, el terreno, el presupuesto y el plazo real.',
  },
  {
    icon: Target,
    title: 'Control de calidad en obra',
    desc: 'Supervisión técnica en todas las etapas: excavación, estructura, instalaciones y acabados. No esperamos al final para revisar, corregimos en tiempo real.',
  },
  {
    icon: UsersRound,
    title: 'Equipo propio, responsabilidad propia',
    desc: 'La mayor parte de nuestras obras son ejecutadas por personal directo o subcontratistas de largo plazo. No tercerizamos la calidad ni la supervisión.',
  },
];

const METRICS = [
  { number: '+40', label: 'Proyectos entregados', suffix: '' },
  { number: '100', label: 'De satisfacción declarada', suffix: '%' },
  { number: '3', label: 'Años en el mercado regiomontano', suffix: '+' },
  { number: '0', label: 'Proyectos con retrasos mayores a 30 días', suffix: '' },
];

export default function Differentiators() {
  return (
    <section className="differentiators">
      {/* Metrics banner */}
      <div className="metrics section--dark">
        <div className="container metrics__inner">
          {METRICS.map((m, i) => (
            <div key={i} className="metric">
              <span className="metric__number">
                {m.number}
                <em className="metric__suffix">{m.suffix}</em>
              </span>
              <span className="metric__label">{m.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Differentiators grid */}
      <div className="diff-section section section--light">
        <div className="container">
          <div className="section-header">
            <span className="label">¿Por qué ARKON?</span>
            <div className="gold-line" />
            <h2 className="display-lg diff-title">
              Lo que nos diferencia no es el precio.<br />
              <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>Es quién responde cuando la obra lo exige.</em>
            </h2>
          </div>

          <div className="diff-grid">
            {DIFFS.map((d, i) => {
              const Icon = d.icon;
              return (
                <div key={i} className="diff-card">
                  <div className="diff-card__icon-wrap">
                    <Icon size={20} strokeWidth={1.5} />
                  </div>
                  <h3 className="diff-card__title">{d.title}</h3>
                  <p className="diff-card__desc">{d.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
