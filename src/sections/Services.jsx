import Section from '../components/Section.jsx';
import SectionHead from '../components/SectionHead.jsx';
import ServiceCard from '../components/ServiceCard.jsx';

const items = [
  ['mobile', 'Apps móviles', 'iOS y Android que tus clientes abren todos los días — no una vez y desinstalan.'],
  ['web', 'Sitios y tiendas web', 'Rápidos, listos para Google y diseñados para convertir la visita en venta.'],
  ['system', 'Sistemas a la medida', 'Reservas, caja, inventario y reportes en un solo lugar. Adiós a las planillas sueltas.'],
  ['support', 'Soporte que se queda', 'Actualizaciones, monitoreo y mejoras continuas. Tu software crece contigo.', true],
];

export default function Services() {
  return (
    <Section id="servicios">
      <SectionHead eyebrow="Qué hacemos" title="Un equipo, cuatro formas de resolverte la vida"
        sub="Elige por dónde empezar. Nosotros nos encargamos de que todo funcione junto." />
      <div className="ox-grid-4" style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 'var(--sp-5)' }}>
        {items.map(([icon, title, desc, isSupport], i) => (
          <ServiceCard key={i} icon={icon} title={title} description={desc} id={isSupport ? 'servicio-soporte' : undefined} />
        ))}
      </div>
    </Section>
  );
}
