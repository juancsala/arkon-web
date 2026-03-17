import { useEffect } from 'react';
import { X, MapPin, Calendar, Ruler, ArrowRight } from 'lucide-react';
import './ProjectModal.css';

export interface ProjectDetail {
  id: number;
  image: string;
  imageDetail: string;
  name: string;
  category: string;
  location: string;
  desc: string;
  highlight: string;
  year: string;
  area: string;
  duration: string;
  challenge: string;
  solution: string;
  scope: string[];
}

interface Props {
  project: ProjectDetail | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: Props) {
  useEffect(() => {
    if (!project) return;
    document.body.style.overflow = 'hidden';
    const handleKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        {/* Close */}
        <button className="modal__close" onClick={onClose} aria-label="Cerrar">
          <X size={20} />
        </button>

        {/* Hero image */}
        <div className="modal__hero">
          <img src={project.image} alt={project.name} className="modal__hero-img" />
          <div className="modal__hero-overlay" />
          <div className="modal__hero-content">
            <span className="modal__category label">{project.category}</span>
            <h2 className="modal__name">{project.name}</h2>
            <div className="modal__location">
              <MapPin size={13} strokeWidth={1.5} />
              <span>{project.location}</span>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="modal__body">
          {/* Metrics row */}
          <div className="modal__metrics">
            <div className="modal__metric">
              <Ruler size={14} className="modal__metric-icon" />
              <span className="modal__metric-value">{project.area}</span>
              <span className="modal__metric-label">Superficie</span>
            </div>
            <div className="modal__metric">
              <Calendar size={14} className="modal__metric-icon" />
              <span className="modal__metric-value">{project.duration}</span>
              <span className="modal__metric-label">Duración</span>
            </div>
            <div className="modal__metric">
              <span className="modal__metric-value modal__metric-value--year">{project.year}</span>
              <span className="modal__metric-label">Año de entrega</span>
            </div>
          </div>

          {/* Main content */}
          <div className="modal__content">
            <div className="modal__left">
              <div className="modal__block">
                <h3 className="modal__block-title">Descripción del proyecto</h3>
                <p className="modal__block-text">{project.desc}</p>
              </div>

              <div className="modal__block">
                <h3 className="modal__block-title">Reto técnico</h3>
                <p className="modal__block-text">{project.challenge}</p>
              </div>

              <div className="modal__block">
                <h3 className="modal__block-title">Nuestra solución</h3>
                <p className="modal__block-text">{project.solution}</p>
              </div>

              <div className="modal__block">
                <h3 className="modal__block-title">Alcance de los trabajos</h3>
                <ul className="modal__scope">
                  {project.scope.map((item, i) => (
                    <li key={i} className="modal__scope-item">
                      <ArrowRight size={12} className="modal__scope-icon" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="modal__right">
              <img
                src={project.imageDetail}
                alt={`${project.name} — detalle`}
                className="modal__detail-img"
              />
            </div>
          </div>

          {/* CTA */}
          <div className="modal__cta">
            <p className="modal__cta-text">¿Tienes un proyecto similar en mente?</p>
            <button
              className="btn btn-primary"
              onClick={() => {
                onClose();
                setTimeout(() => {
                  document.querySelector('#contacto')?.scrollIntoView({ behavior: 'smooth' });
                }, 300);
              }}
            >
              Solicitar propuesta
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
