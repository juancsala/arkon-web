import './Trajectory.css';

const MILESTONES = [
  {
    year: '2021',
    title: 'Fundación de ARKON',
    desc: 'Cuatro ingenieros civiles con más de 15 años de experiencia combinada deciden fundar ARKON en Monterrey. El primer proyecto: una residencia en San Pedro Garza García.',
  },
  {
    year: '2022',
    title: 'Expansión al sector comercial',
    desc: 'Con 12 proyectos residenciales completados, ARKON da el salto al sector comercial. Se establece el protocolo interno de supervisión y control de calidad.',
  },
  {
    year: '2023',
    title: 'Ingeniería civil e infraestructura',
    desc: 'Se amplía el catálogo de servicios con proyectos de ingeniería civil e infraestructura. Primer contrato industrial en Apodaca.',
  },
  {
    year: '2024',
    title: '+40 proyectos entregados',
    desc: 'ARKON consolida su posición en el mercado regiomontano. Se incorporan nuevos especialistas en diseño estructural y gestión de proyectos.',
  },
];

export default function Trajectory() {
  return (
    <section id="trayectoria" className="trajectory section section--charcoal">
      {/* Background image overlay */}
      <div className="trajectory__bg">
        <img
          src="/assets/brand/blueprints-detail.jpg"
          alt=""
          className="trajectory__bg-img"
          aria-hidden="true"
        />
        <div className="trajectory__bg-overlay" />
      </div>

      <div className="container trajectory__inner">
        {/* Header */}
        <div className="trajectory__header">
          <span className="label">Trayectoria</span>
          <div className="gold-line" />
          <h2 className="display-lg text-white trajectory__title">
            Construimos reputación<br />proyecto a proyecto.
          </h2>
          <p className="body-lg trajectory__sub">
            Somos relativamente nuevos, pero no somos inexpertos. Cada uno de nuestros socios llega con años de obra, gestión y rigor técnico detrás. ARKON nació maduro.
          </p>
        </div>

        {/* Timeline */}
        <div className="timeline">
          {MILESTONES.map((m, i) => (
            <div key={i} className="timeline__item">
              <div className="timeline__year-col">
                <span className="timeline__year">{m.year}</span>
                <div className="timeline__dot" />
              </div>
              <div className="timeline__content">
                <h3 className="timeline__title">{m.title}</h3>
                <p className="timeline__desc">{m.desc}</p>
              </div>
            </div>
          ))}
          {/* Timeline line */}
          <div className="timeline__line" />
        </div>

        {/* Philosophy block */}
        <div className="philosophy">
          <div className="philosophy__image-col">
            <img
              src="/assets/brand/site-supervision.jpg"
              alt="Supervisión técnica en obra ARKON"
              className="philosophy__image"
            />
          </div>
          <div className="philosophy__text-col">
            <span className="label">Nuestra filosofía</span>
            <div className="gold-line" />
            <h3 className="display-md text-white philosophy__title">
              "La calidad no es un accidente. Es el resultado de un proceso deliberado."
            </h3>
            <p className="body-lg philosophy__text">
              En ARKON creemos que cada proyecto merece un equipo comprometido de principio a fin. No subcontratamos la responsabilidad. Supervisamos cada etapa, comunicamos cada avance y entregamos exactamente lo que prometimos.
            </p>
            <p className="body-lg philosophy__text">
              El cliente no debería preocuparse por su obra. Para eso estamos nosotros.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
