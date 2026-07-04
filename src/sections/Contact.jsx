import { useState } from 'react';
import Section from '../components/Section.jsx';
import AmbientGlow from '../components/AmbientGlow.jsx';
import SectionHead from '../components/SectionHead.jsx';
import SpotlightCard from '../components/SpotlightCard.jsx';
import Input from '../components/Input.jsx';
import Button from '../components/Button.jsx';
import Icon from '../components/Icon.jsx';

const directs = [
  ['mail', 'Email', 'jhuniorremberto1@gmail.com'],
  ['phone', 'WhatsApp / teléfono', '+591 — consultar'],
  ['external', 'Redes', '@oxtrum.bo'],
];

export default function Contact() {
  const [sent, setSent] = useState(false);
  const submit = (e) => { e.preventDefault(); setSent(true); };
  return (
    <Section id="contacto" style={{ position: 'relative', borderTop: '1px solid var(--border-hairline)' }}>
      <AmbientGlow variant="b" />
      <div style={{ position: 'relative' }}>
        <SectionHead eyebrow="Contacto" title="Cuéntanos tu idea hoy"
          sub="Te respondemos en menos de 24 horas con una propuesta clara y sin compromiso."
          align="center" />
        <div className="ox-contact" style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 'var(--sp-7)', alignItems: 'start', maxWidth: 980, margin: '0 auto' }}>
          <SpotlightCard padding="var(--sp-7)">
            {sent ? (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'var(--sp-4)', padding: 'var(--sp-6) 0' }}>
                <span style={{ display: 'inline-flex', width: 56, height: 56, borderRadius: '50%', alignItems: 'center', justifyContent: 'center', background: 'var(--ox-teal-08)', border: '1px solid var(--border-accent)', color: 'var(--accent-bright)' }}>
                  <Icon name="check" size={28} />
                </span>
                <h3 style={{ fontSize: 'var(--fs-h3)', fontWeight: 'var(--fw-semibold)' }}>¡Mensaje enviado!</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--fs-small)' }}>Te contactaremos en menos de 24 horas.</p>
              </div>
            ) : (
              <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--sp-5)' }}>
                <Input label="Nombre" placeholder="Tu nombre" required />
                <Input label="Email" type="email" placeholder="tu@correo.com" required />
                <Input label="Mensaje" as="textarea" rows={5} placeholder="Cuéntanos qué quieres construir y para cuándo…" required />
                <Button variant="primary" size="lg" type="submit" iconRight={<Icon name="arrow" size={18} />}>
                  Solicitar cotización gratis
                </Button>
                <p style={{ fontSize: 'var(--fs-caption)', color: 'var(--text-tertiary)', textAlign: 'center' }}>
                  Sin compromiso. Tu información no se comparte con nadie.
                </p>
              </form>
            )}
          </SpotlightCard>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--sp-4)' }}>
            {directs.map(([icon, label, val]) => (
              <SpotlightCard key={label} padding="var(--sp-5)" radius="var(--radius-md)">
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--sp-4)' }}>
                  <span style={{ display: 'inline-flex', width: 44, height: 44, flex: 'none', borderRadius: 'var(--radius-sm)', alignItems: 'center', justifyContent: 'center', background: 'var(--ox-teal-08)', border: '1px solid var(--ox-teal-25)', color: 'var(--accent-bright)' }}>
                    <Icon name={icon} size={22} />
                  </span>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    <span style={{ fontSize: 'var(--fs-small)', fontWeight: 'var(--fw-semibold)' }}>{label}</span>
                    <span style={{ fontSize: 'var(--fs-caption)', color: 'var(--text-tertiary)' }}>{val}</span>
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
