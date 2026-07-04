import Section from '../components/Section.jsx';
import AmbientGlow from '../components/AmbientGlow.jsx';
import { Eyebrow, CheckItem } from '../components/SectionHead.jsx';
import Tag from '../components/Tag.jsx';
import Button from '../components/Button.jsx';
import Icon from '../components/Icon.jsx';
import BorderGlow from '../components/BorderGlow.jsx';
import DeviceFrame from '../components/DeviceFrame.jsx';

function ProjectMock() {
  return (
    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(160deg,#1A1F27,#0C0F14)', padding: 22, display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ height: 12, width: 96, borderRadius: 6, background: 'rgba(242,242,242,.14)' }} />
        <div style={{ height: 22, width: 74, borderRadius: 999, background: 'var(--ox-teal-15)', border: '1px solid var(--border-accent)' }} />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10, marginTop: 6 }}>
        {[0, 1, 2].map((i) => (
          <div key={i} style={{ height: 64, borderRadius: 10, background: 'rgba(242,242,242,.04)', border: `1px solid ${i === 1 ? 'var(--border-accent)' : 'var(--border-hairline)'}`, boxShadow: i === 1 ? 'var(--glow-rest)' : 'none' }} />
        ))}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 4 }}>
        {[0.9, 0.7, 0.5].map((w, i) => (
          <div key={i} style={{ height: 9, width: `${w * 100}%`, borderRadius: 5, background: 'rgba(242,242,242,.08)' }} />
        ))}
      </div>
      <div style={{ marginTop: 'auto', display: 'flex', gap: 10 }}>
        <div style={{ height: 34, width: 130, borderRadius: 999, background: 'var(--accent)', boxShadow: 'var(--glow-rest)' }} />
        <div style={{ height: 34, width: 100, borderRadius: 999, background: 'rgba(242,242,242,.05)', border: '1px solid var(--border-hairline)' }} />
      </div>
    </div>
  );
}

const stack = ['Next.js', 'React', 'TypeScript', 'Java/Spring Boot', 'PostgreSQL'];
const results = [
  'Reservas multi-paso con aprobación — cero llamadas perdidas',
  'Punto de venta integrado con QR y efectivo',
  'Reportes financieros exportables con un clic',
];

export default function FeaturedProject() {
  return (
    <Section id="proyecto" style={{ position: 'relative', borderTop: '1px solid var(--border-hairline)', borderBottom: '1px solid var(--border-hairline)' }}>
      <AmbientGlow variant="a" />
      <div className="ox-feature" style={{ position: 'relative', display: 'grid', gridTemplateColumns: '1fr 1.05fr', gap: 'var(--sp-9)', alignItems: 'center' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--sp-5)' }}>
          <Eyebrow>Caso real · atrevida.fit</Eyebrow>
          <h2 style={{ fontSize: 'var(--fs-h2)', fontWeight: 'var(--fw-bold)', letterSpacing: 'var(--ls-heading)' }}>
            De la agenda en papel<br />a una máquina de reservas
          </h2>
          <p style={{ fontSize: 'var(--fs-small)', color: 'var(--accent-bright)', fontWeight: 'var(--fw-medium)', marginTop: '-4px' }}>
            AtrevidaFit · Centro de estética · Cochabamba, Bolivia
          </p>
          <p style={{ fontSize: 'var(--fs-body)', color: 'var(--text-secondary)', lineHeight: 'var(--lh-body)' }}>
            Antes: reservas por WhatsApp, cobros en un cuaderno y cierres de caja a mano. Hoy: agenda, punto de venta y finanzas corriendo solos en una sola plataforma.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--sp-3)' }}>
            {results.map((r) => <CheckItem key={r}>{r}</CheckItem>)}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--sp-2)', marginTop: 'var(--sp-2)' }}>
            {stack.map((s) => <Tag key={s}>{s}</Tag>)}
          </div>
          <div style={{ marginTop: 'var(--sp-3)' }}>
            <Button variant="secondary" href="https://atrevida.fit" target="_blank" rel="noreferrer" iconRight={<Icon name="external" size={16} />}>
              Ver en vivo — atrevida.fit
            </Button>
          </div>
        </div>
        <BorderGlow borderRadius={18} edgeSensitivity={4} glowRadius={56} glowIntensity={1.15} coneSpread={34} style={{ width: '100%' }}>
          <DeviceFrame url="atrevida.fit" glow={false} style={{ margin: 14 }}>
            <ProjectMock />
          </DeviceFrame>
        </BorderGlow>
      </div>
    </Section>
  );
}
