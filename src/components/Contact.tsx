import { useState } from 'react';
import { Phone, Mail, MapPin, Send, CheckCircle } from 'lucide-react';
import './Contact.css';

const SERVICES_OPTIONS = [
  'Construcción Residencial',
  'Construcción Comercial',
  'Remodelación',
  'Ingeniería Civil',
  'Supervisión de Obra',
  'Soluciones Estructurales',
  'Otro',
];

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    // Simulate send (demo mode)
    await new Promise(r => setTimeout(r, 1200));
    setSending(false);
    setSent(true);
  };

  return (
    <section id="contacto" className="contact section section--dark">
      <div className="container">
        <div className="contact__grid">
          {/* Left: Info */}
          <div className="contact__info">
            <span className="label">Hablemos</span>
            <div className="gold-line" />
            <h2 className="display-lg text-white contact__title">
              Tu próximo proyecto<br />
              <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>empieza aquí.</em>
            </h2>

            <p className="body-lg contact__desc">
              Cuéntanos tu proyecto y en menos de 24 horas te contactamos para agendar una visita técnica sin costo.
            </p>

            <div className="contact__details">
              <a href="tel:+528123456789" className="contact__detail-item">
                <div className="contact__detail-icon">
                  <Phone size={16} strokeWidth={1.5} />
                </div>
                <div>
                  <span className="contact__detail-label">Teléfono</span>
                  <span className="contact__detail-value">+52 81 2345 6789</span>
                </div>
              </a>

              <a href="mailto:contacto@arkon.mx" className="contact__detail-item">
                <div className="contact__detail-icon">
                  <Mail size={16} strokeWidth={1.5} />
                </div>
                <div>
                  <span className="contact__detail-label">Correo</span>
                  <span className="contact__detail-value">contacto@arkon.mx</span>
                </div>
              </a>

              <div className="contact__detail-item">
                <div className="contact__detail-icon">
                  <MapPin size={16} strokeWidth={1.5} />
                </div>
                <div>
                  <span className="contact__detail-label">Oficinas</span>
                  <span className="contact__detail-value">Av. Lázaro Cárdenas 2400<br />Valle Oriente, Monterrey, N.L. 66260</span>
                </div>
              </div>
            </div>

            {/* Brand quote */}
            <div className="contact__quote">
              <span className="contact__quote-line" />
              <p className="contact__quote-text">
                "Cada consulta es el inicio de una obra que puede cambiar un espacio para siempre."
              </p>
            </div>
          </div>

          {/* Right: Form */}
          <div className="contact__form-wrap">
            {sent ? (
              <div className="contact__success">
                <CheckCircle size={40} className="contact__success-icon" />
                <h3 className="contact__success-title">Mensaje enviado</h3>
                <p className="contact__success-text">
                  Gracias por contactarnos. Uno de nuestros ingenieros se pondrá en contacto contigo en las próximas 24 horas.
                </p>
                <button
                  className="btn btn-outline"
                  onClick={() => { setSent(false); setForm({ name:'', email:'', phone:'', service:'', message:'' }); }}
                >
                  Enviar otro mensaje
                </button>
              </div>
            ) : (
              <form className="contact__form" onSubmit={handleSubmit}>
                <div className="form-row form-row--2">
                  <div className="form-group">
                    <label className="form-label">Nombre completo *</label>
                    <input
                      type="text"
                      name="name"
                      className="form-input"
                      placeholder="Ej. Carlos Martínez"
                      value={form.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Correo electrónico *</label>
                    <input
                      type="email"
                      name="email"
                      className="form-input"
                      placeholder="correo@empresa.com"
                      value={form.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-row form-row--2">
                  <div className="form-group">
                    <label className="form-label">Teléfono</label>
                    <input
                      type="tel"
                      name="phone"
                      className="form-input"
                      placeholder="+52 81 0000 0000"
                      value={form.phone}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Tipo de servicio *</label>
                    <select
                      name="service"
                      className="form-input form-select"
                      value={form.service}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Seleccionar servicio</option>
                      {SERVICES_OPTIONS.map(s => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Cuéntanos tu proyecto *</label>
                  <textarea
                    name="message"
                    className="form-input form-textarea"
                    placeholder="Describe brevemente el proyecto: ubicación, tipo de construcción, m², plazo estimado..."
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-footer">
                  <p className="form-note">
                    Visita técnica sin costo · Respuesta en menos de 24 horas
                  </p>
                  <button
                    type="submit"
                    className="btn btn-primary form-submit"
                    disabled={sending}
                  >
                    {sending ? 'Enviando...' : (
                      <>Enviar solicitud <Send size={15} /></>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
