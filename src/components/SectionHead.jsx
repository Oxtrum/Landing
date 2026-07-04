export function Eyebrow({ children }) {
  return (
    <span style={{ fontSize: 'var(--fs-micro)', letterSpacing: 'var(--ls-eyebrow)', textTransform: 'uppercase', color: 'var(--accent-bright)', fontWeight: 'var(--fw-semibold)' }}>
      {children}
    </span>
  );
}

export function CheckItem({ children, size = 'var(--fs-small)' }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10, fontSize: size, color: 'var(--text-secondary)' }}>
      <span style={{ display: 'inline-flex', width: 20, height: 20, flex: 'none', alignItems: 'center', justifyContent: 'center', borderRadius: '50%', background: 'var(--ox-teal-08)', border: '1px solid var(--ox-teal-25)', color: 'var(--accent-bright)' }}>
        <svg viewBox="0 0 24 24" width={11} height={11} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polyline points="5 12.5 10 17.5 19 6.5"/>
        </svg>
      </span>
      {children}
    </span>
  );
}

export default function SectionHead({ eyebrow, title, sub, align = 'left' }) {
  const center = align === 'center';
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--sp-4)',
      alignItems: center ? 'center' : 'flex-start', textAlign: align,
      marginBottom: 'var(--sp-8)', maxWidth: center ? 760 : 680,
      marginLeft: center ? 'auto' : 0, marginRight: center ? 'auto' : 0 }}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 style={{ fontSize: 'var(--fs-h2)', fontWeight: 'var(--fw-bold)', letterSpacing: 'var(--ls-heading)' }}>{title}</h2>
      {sub && <p style={{ fontSize: 'var(--fs-body-lg)', color: 'var(--text-secondary)', lineHeight: 'var(--lh-snug)' }}>{sub}</p>}
    </div>
  );
}
