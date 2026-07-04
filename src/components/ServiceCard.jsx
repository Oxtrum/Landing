import { useRef, useState } from 'react';
import Icon from './Icon.jsx';

export default function ServiceCard({ icon = 'mobile', title, description, href, id, style, ...rest }) {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 50, y: 0 });
  const [hover, setHover] = useState(false);
  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setPos({ x: e.clientX - r.left, y: e.clientY - r.top });
  };
  const Comp = href ? 'a' : 'div';
  const extra = href ? { href } : {};
  return (
    <Comp ref={ref} id={id} onMouseMove={onMove} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{ position: 'relative', overflow: 'hidden', display: 'block', textDecoration: 'none', color: 'inherit',
        minHeight: 232, padding: 'var(--sp-6)', borderRadius: 'var(--radius-md)',
        background: 'var(--surface-card)', backgroundImage: 'var(--grad-card)',
        border: `1px solid ${hover ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
        boxShadow: hover ? 'var(--glow-hover)' : 'var(--inset-topline)',
        transform: hover ? 'translateY(-4px)' : 'translateY(0)',
        transition: 'box-shadow var(--dur-glow) var(--ease-out), border-color var(--dur) var(--ease-out), transform var(--dur) var(--ease-out)',
        ...style }} {...extra} {...rest}>
      <span aria-hidden="true" style={{ pointerEvents: 'none', position: 'absolute', inset: 0,
        opacity: hover ? 1 : 0, transition: 'opacity var(--dur) var(--ease-in-out)',
        background: `radial-gradient(220px circle at ${pos.x}px ${pos.y}px, var(--ox-teal-15), transparent 60%)` }} />
      <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', gap: 'var(--sp-5)', height: '100%' }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 54, height: 54,
          borderRadius: 'var(--radius-sm)', background: 'var(--ox-teal-08)', border: '1px solid var(--ox-teal-25)',
          color: 'var(--accent-bright)', boxShadow: hover ? '0 0 22px -6px var(--ox-teal-40)' : 'none',
          transition: 'box-shadow var(--dur) var(--ease-out)' }}>
          <Icon name={icon} size={26} strokeWidth={1.4} />
        </span>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 'auto' }}>
          <h3 style={{ fontSize: 'var(--fs-h3)', fontWeight: 'var(--fw-semibold)', lineHeight: 1.15 }}>{title}</h3>
          <p style={{ fontSize: 'var(--fs-small)', color: 'var(--text-secondary)', lineHeight: 'var(--lh-snug)' }}>{description}</p>
        </div>
        <span aria-hidden="true" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 'var(--fs-caption)',
          fontWeight: 'var(--fw-semibold)', color: 'var(--accent-bright)',
          opacity: hover ? 1 : 0, transform: hover ? 'translateX(0)' : 'translateX(-6px)',
          transition: 'opacity var(--dur) var(--ease-out), transform var(--dur) var(--ease-out)' }}>
          Saber más <Icon name="arrow" size={15} strokeWidth={1.8} />
        </span>
      </div>
    </Comp>
  );
}
