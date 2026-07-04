import { useRef, useState } from 'react';

export default function SpotlightCard({ children, spotlightColor = 'rgba(28,198,198,.18)', radius = 'var(--radius-lg)', padding = 'var(--sp-7)', style, ...rest }) {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);
  const onMove = (e) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    setPos({ x: e.clientX - r.left, y: e.clientY - r.top });
  };
  return (
    <div ref={ref} onMouseMove={onMove} onMouseEnter={() => setOpacity(.7)} onMouseLeave={() => setOpacity(0)}
      style={{ position: 'relative', overflow: 'hidden', borderRadius: radius, border: '1px solid var(--border-hairline-strong)', background: 'var(--surface-card)', padding, boxShadow: 'var(--inset-topline)', ...style }} {...rest}>
      <div style={{ pointerEvents: 'none', position: 'absolute', inset: 0, opacity, transition: 'opacity .5s var(--ease-in-out)', background: `radial-gradient(circle at ${pos.x}px ${pos.y}px, ${spotlightColor}, transparent 70%)` }} />
      <div style={{ position: 'relative', zIndex: 1 }}>{children}</div>
    </div>
  );
}
