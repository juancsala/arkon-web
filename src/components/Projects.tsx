import { useState } from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import ProjectModal, { type ProjectDetail } from './ProjectModal';
import './Projects.css';

const CATEGORIES = ['Todos', 'Residencial', 'Comercial', 'Industrial', 'Remodelación', 'Infraestructura'];

const PROJECTS: ProjectDetail[] = [
  {
    id: 1,
    image: '/assets/projects/project-01.jpg',
    imageDetail: '/assets/projects/project-01b.jpg',
    name: 'Residencia Sierra Norte',
    category: 'Residencial',
    location: 'San Pedro Garza García, N.L.',
    desc: 'Casa habitación de 420 m² con doble altura, estructura de concreto reforzado y acabados premium. Proyecto desarrollado en 14 meses, con gestión integral desde el levantamiento topográfico hasta la entrega de llaves.',
    highlight: '420 m²',
    year: '2023',
    area: '420 m²',
    duration: '14 meses',
    challenge: 'El terreno presentaba un desnivel de 4.5 metros con riesgo de erosión en temporada de lluvias, lo que complicaba el diseño de la cimentación y el acceso vehicular al predio.',
    solution: 'Diseñamos una cimentación compensada con muros de contención en concreto armado y drenaje perimetral. El acceso se resolvió con rampa vehicular integrada al diseño arquitectónico sin afectar el jardín frontal.',
    scope: [
      'Proyecto ejecutivo estructural y arquitectónico',
      'Cimentación especial con losa de cimentación',
      'Muros de contención y taludes',
      'Estructura de concreto en dos niveles',
      'Instalaciones hidráulicas, sanitarias y eléctricas',
      'Acabados interiores y exteriores premium',
      'Herrería, carpintería y cancelería de aluminio',
      'Paisajismo y jardín exterior',
    ],
  },
  {
    id: 2,
    image: '/assets/projects/project-02.jpg',
    imageDetail: '/assets/projects/project-02b.jpg',
    name: 'Plaza Contempo Monterrey',
    category: 'Comercial',
    location: 'Monterrey Centro, N.L.',
    desc: 'Desarrollo comercial de dos niveles con 18 locales comerciales, estructura metálica y fachada de vidrio templado. Incluye estacionamiento subterráneo para 40 cajones y sistemas MEP completos.',
    highlight: '18 locales',
    year: '2023',
    area: '1,850 m²',
    duration: '18 meses',
    challenge: 'El proyecto debía construirse en un lote de esquina con alta densidad vehicular, sin interrumpir la actividad comercial de los negocios colindantes durante toda la obra.',
    solution: 'Implementamos un programa de obra por etapas con cierres parciales nocturnos y señalización especial. La estructura metálica prefabricada redujo el tiempo de montaje en un 35% respecto a concreto colado en sitio.',
    scope: [
      'Diseño estructural con estructura metálica',
      'Excavación y cimentación para sótano de estacionamiento',
      'Montaje de estructura metálica prefabricada',
      'Fachada de vidrio templado con perfilería de aluminio',
      'Instalaciones especiales: voz/datos, CCTV, incendio',
      'Acabados de locales en obra gris lista para arrendamiento',
      'Señalización, accesos y estacionamiento',
    ],
  },
  {
    id: 3,
    image: '/assets/projects/project-03.jpg',
    imageDetail: '/assets/projects/project-03b.jpg',
    name: 'Nave Industrial Apodaca',
    category: 'Industrial',
    location: 'Parque Industrial Stiva, Apodaca, N.L.',
    desc: 'Nave industrial de 2,800 m² con estructura de acero IMSA, cubierta termo-acústica, piso epóxico industrial y sistemas MEP completos. Edificación entregada en 6 meses bajo contrato llave en mano.',
    highlight: '2,800 m²',
    year: '2024',
    area: '2,800 m²',
    duration: '6 meses',
    challenge: 'El cliente requería entrega en 6 meses para iniciar operaciones con un contrato manufacturero activo. El terreno tenía problemas de compactación en 40% de su superficie por rellenos previos inadecuados.',
    solution: 'Ejecutamos pre-compactación con vibro-compactación dinámica y rediseñamos la losa de piso industrial con fibra de acero. La estructura metálica se prefabricó en paralelo, logrando la entrega en tiempo y forma.',
    scope: [
      'Trazo y nivelación topográfica',
      'Tratamiento de suelo con vibro-compactación',
      'Cimentación con dados de concreto y anclas',
      'Estructura de acero IMSA prefabricada',
      'Cubierta termo-acústica con panel sándwich',
      'Losa de piso industrial con fibra de acero (FC-4000)',
      'Instalación eléctrica industrial trifásica',
      'Oficinas administrativas y sanitarios',
      'Patio de maniobras y acceso con guardianía',
    ],
  },
  {
    id: 4,
    image: '/assets/projects/project-04.jpg',
    imageDetail: '/assets/projects/project-04b.jpg',
    name: 'Renovación Cumbres Elite',
    category: 'Remodelación',
    location: 'Cumbres 8vo Sector, Monterrey, N.L.',
    desc: 'Transformación integral de vivienda de 280 m² de los años 90: derribo de muros, nueva distribución de planta, cocina abierta estilo nórdico, dos baños de autor y sistema de climatización VRF.',
    highlight: '280 m²',
    year: '2022',
    area: '280 m²',
    duration: '5 meses',
    challenge: 'La vivienda original tenía una distribución de muros de carga que limitaba la apertura de espacios sociales. Además, las instalaciones eléctricas e hidráulicas estaban en mal estado y debían reemplazarse completamente.',
    solution: 'Realizamos dictamen estructural previo y diseñamos una solución de refuerzo con trabes metálicas empotradas que permiten abrir el área social sin comprometer la integridad estructural. Se sustituyeron 100% de las instalaciones ocultas.',
    scope: [
      'Dictamen estructural y proyecto de intervención',
      'Derribo selectivo con conservación de elementos estructurales',
      'Trabes metálicas de refuerzo para apertura de vanos',
      'Nueva distribución arquitectónica en planta baja',
      'Reposición total de instalaciones hidráulicas y eléctricas',
      'Cocina integral con isla y acabados de importación',
      'Dos baños de autor con mármol y herrería de acero negro',
      'Sistema de climatización VRF multi-split',
      'Pisos de madera natural y porcelanato gran formato',
    ],
  },
  {
    id: 5,
    image: '/assets/projects/project-05.jpg',
    imageDetail: '/assets/projects/project-05b.jpg',
    name: 'Corporativo Río Santa Catarina',
    category: 'Comercial',
    location: 'Santa Catarina, N.L.',
    desc: 'Edificio corporativo de 5 niveles con 3,200 m² de área rentable. Fachada ventilada con panel de aluminio, doble altura en lobby, eficiencia energética certificada y estacionamiento para 80 vehículos.',
    highlight: '5 niveles',
    year: '2024',
    area: '3,200 m²',
    duration: '20 meses',
    challenge: 'El terreno colinda con el arroyo Santa Catarina, lo que implicó estudios de inundabilidad, restricciones de uso de suelo y coordinación con CONAGUA para la aprobación de la cimentación profunda.',
    solution: 'Diseñamos cimentación con pilas de 12 metros de profundidad y viga de cimentación perimetral. La planta baja se elevó 1.5m sobre el nivel del arroyo con rampa vehicular integrada. Se obtuvo toda la normatividad en plazo.',
    scope: [
      'Proyecto ejecutivo arquitectónico y estructural',
      'Cimentación profunda con pilas de concreto',
      'Estructura de concreto reforzado en 5 niveles',
      'Fachada ventilada con panel de aluminio ACM',
      'Lobby de doble altura con muro cortina',
      'Instalaciones especiales (BMS, CCTV, control de acceso)',
      'Sistema de climatización central con chillers',
      'Acabados de lobby, pasillos y baños comunes',
      'Estacionamiento subterráneo en sótano',
    ],
  },
  {
    id: 6,
    image: '/assets/projects/project-06.jpg',
    imageDetail: '/assets/projects/project-06b.jpg',
    name: 'Infraestructura Expo Monterrey',
    category: 'Infraestructura',
    location: 'Distrito Expo, Monterrey, N.L.',
    desc: 'Puente peatonal de 80 metros lineales con estructura mixta acero-concreto, iluminación LED integrada en barandal y acabado de plataforma con pavimento permeable. Proyecto de concurso abierto ganado por ARKON.',
    highlight: '80 ml',
    year: '2023',
    area: '480 m²',
    duration: '8 meses',
    challenge: 'La instalación del puente requería cruzar una vialidad de alta circulación sin interrumpir el tráfico vehicular durante el montaje de los elementos estructurales principales.',
    solution: 'Se fabricaron los elementos de armadura en taller y se montaron en tramos nocturnos con grúa telescópica durante cierres parciales de 6 horas. El puente fue izado en 3 noches consecutivas con tolerancia milimétrica.',
    scope: [
      'Proyecto de ingeniería estructural y análisis sísmico',
      'Fabricación de armadura metálica en taller certificado',
      'Cimentaciones en ambos extremos con pilotes',
      'Montaje nocturno con grúa telescópica de 100 ton',
      'Pavimento permeable con adoquín especial',
      'Iluminación LED integrada en barandal de cristal',
      'Pintura anticorrosiva y recubrimiento final',
      'Tramitación de permisos ante Tránsito y SCT',
    ],
  },
];

export default function Projects() {
  const [active, setActive] = useState('Todos');
  const [hovered, setHovered] = useState<number | null>(null);
  const [selected, setSelected] = useState<ProjectDetail | null>(null);

  const filtered = active === 'Todos'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === active);

  return (
    <section id="proyectos" className="projects section section--off-white">
      <div className="container">
        <div className="section-header">
          <span className="label">Portafolio</span>
          <div className="gold-line" />
          <h2 className="display-lg projects__title">
            Proyectos que definen<br />
            <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>nuestra forma de trabajar.</em>
          </h2>
        </div>

        {/* Filter tabs */}
        <div className="projects__filters">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={`projects__filter ${active === cat ? 'projects__filter--active' : ''}`}
              onClick={() => setActive(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects grid */}
        <div className="projects__grid">
          {filtered.map((project) => (
            <div
              key={project.id}
              className={`project-card ${hovered === project.id ? 'project-card--hovered' : ''}`}
              onMouseEnter={() => setHovered(project.id)}
              onMouseLeave={() => setHovered(null)}
            >
              {/* Image */}
              <div className="project-card__image-wrap">
                <img
                  src={project.image}
                  alt={project.name}
                  className="project-card__image"
                  loading="lazy"
                />
                <div className="project-card__overlay" />
                <span className="project-card__highlight">{project.highlight}</span>
                <span className="project-card__category">{project.category}</span>
              </div>

              {/* Info */}
              <div className="project-card__info">
                <div className="project-card__location">
                  <MapPin size={12} strokeWidth={1.5} />
                  <span>{project.location}</span>
                </div>
                <h3 className="project-card__name">{project.name}</h3>
                <p className="project-card__desc">{project.desc}</p>
                <button
                  className="project-card__link"
                  onClick={() => setSelected(project)}
                >
                  Ver detalle <ArrowRight size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* View all */}
        <div className="projects__view-all">
          <a href="#contacto"
             className="btn btn-outline-dark"
             onClick={(e) => { e.preventDefault(); document.querySelector('#contacto')?.scrollIntoView({ behavior: 'smooth' }); }}>
            ¿Tienes un proyecto? Hablemos
            <ArrowRight size={16} />
          </a>
        </div>
      </div>

      {/* Modal */}
      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
