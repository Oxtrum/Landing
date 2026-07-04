import Section from '../components/Section.jsx';
import Tag from '../components/Tag.jsx';
import GradientText from '../components/GradientText.jsx';
import Button from '../components/Button.jsx';
import Icon from '../components/Icon.jsx';
import { CheckItem } from '../components/SectionHead.jsx';

export default function Hero() {
  return (
    <div id="top" style={{ position: 'relative', overflow: 'hidden' }}>
      <div aria-hidden="true" style={{ position: 'absolute', inset: 0, background: 'var(--grad-hero-glow)', pointerEvents: 'none' }} />
      <div aria-hidden="true" style={{ position: 'absolute', top: '-22%', left: '50%', width: 760, height: 760, transform: 'translateX(-50%)', borderRadius: '50%', background: 'radial-gradient(circle, var(--ox-teal-15), transparent 60%)', filter: 'blur(24px)', pointerEvents: 'none' }} />
      <Section style={{ position: 'relative', paddingTop: 'clamp(4.5rem,13vh,9rem)', paddingBottom: 'clamp(5rem,14vh,10rem)' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 'var(--sp-6)', maxWidth: 960, margin: '0 auto' }}>
          <Tag variant="accent">Software · Bolivia</Tag>
          <h1 style={{ fontSize: 'var(--fs-display)', fontWeight: 'var(--fw-bold)', letterSpacing: 'var(--ls-display)', lineHeight: 'var(--lh-tight)' }}>
            Software a medida para<br />negocios que <GradientText>exigen más</GradientText>
          </h1>
          <p style={{ fontSize: 'var(--fs-body-lg)', color: 'var(--text-secondary)', lineHeight: 'var(--lh-snug)', maxWidth: 640 }}>
            Diseñamos y construimos soluciones digitales que optimizan tu operación, impulsan tus ventas y escalan con tu negocio. Resultados reales, en semanas.
          </p>
          <div style={{ display: 'flex', gap: 'var(--sp-4)', flexWrap: 'wrap', justifyContent: 'center', marginTop: 'var(--sp-2)' }}>
            <Button variant="primary" size="lg" href="#contacto" iconRight={<Icon name="arrow" size={18} />}>
              Agenda tu diagnóstico gratis
            </Button>
            <Button variant="ghost" size="lg" href="#proyecto">Ver un caso real</Button>
          </div>
          <div style={{ display: 'flex', gap: 'var(--sp-6)', flexWrap: 'wrap', justifyContent: 'center', marginTop: 'var(--sp-4)' }}>
            <CheckItem>Respuesta garantizada en menos de 24 horas</CheckItem>
            <CheckItem>Propiedad total del código, sin ataduras</CheckItem>
            <CheckItem>Soporte continuo después de cada entrega</CheckItem>
          </div>
        </div>
      </Section>
    </div>
  );
}
