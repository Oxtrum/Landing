import Section from '../components/Section.jsx';
import SectionHead from '../components/SectionHead.jsx';
import ProcessStep from '../components/ProcessStep.jsx';

const steps = [
  ['requirements', 'Levantamiento', 'Entendemos tu problema real antes de escribir una línea de código.'],
  ['design', 'Diseño', 'Flujos e interfaces claras, validadas contigo antes de construir.'],
  ['develop', 'Desarrollo', 'Construcción iterativa: ves avances reales cada semana.'],
  ['delivery', 'Entrega', 'Puesta en producción sin sorpresas, con todo documentado.'],
  ['support', 'Soporte', 'Seguimos contigo después del lanzamiento — es parte del trato.'],
];

export default function Process() {
  return (
    <Section id="proceso">
      <SectionHead eyebrow="Proceso de trabajo" title="Sabrás exactamente qué pasa en cada etapa"
        sub="Un proceso claro de cinco pasos, sin letra chica ni sorpresas de presupuesto." />
      <div className="ox-steps" style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 'var(--sp-4)' }}>
        {steps.map(([icon, title, desc], i) => (
          <ProcessStep key={i} index={i + 1} icon={icon} title={title} description={desc} isLast={i === 4} linked={i === 4} />
        ))}
      </div>
      <p style={{ marginTop: 'var(--sp-6)', fontSize: 'var(--fs-small)', color: 'var(--text-tertiary)' }}>
        El paso 5 es el mismo compromiso que nuestro servicio de{' '}
        <a href="#servicio-soporte" style={{ color: 'var(--accent-bright)' }}>Mantenimiento y soporte</a>: no desaparecemos después de entregar.
      </p>
    </Section>
  );
}
