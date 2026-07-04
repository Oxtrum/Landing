import Icon from './Icon.jsx';

export default function ProcessStep({ index = 1, title, description, icon, isLast = false, linked = false, style, ...rest }) {
  const node = (
    <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 56, height: 56,
      flex: 'none', borderRadius: 'var(--radius-pill)',
      background: linked ? 'var(--accent)' : 'var(--surface-card)',
      border: `1px solid ${linked ? 'var(--accent)' : 'var(--border-hairline-strong)'}`,
      color: linked ? '#04141B' : 'var(--accent-bright)',
      boxShadow: linked ? 'var(--glow-strong)' : 'var(--glow-rest)',
      fontFamily: 'var(--font-sans)', fontWeight: 'var(--fw-semibold)', fontSize: 'var(--fs-h4)' }}>
      {icon ? <Icon name={icon} size={26} strokeWidth={1.4} /> : String(index).padStart(2, '0')}
    </span>
  );
  const connector = !isLast && (
    <span aria-hidden="true" style={{ flex: 1, height: 1, minWidth: 24, background: 'linear-gradient(90deg, var(--border-accent), var(--border-hairline) 80%)' }} />
  );
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--sp-4)', flex: 1, ...style }} {...rest}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--sp-3)', width: '100%' }}>
        {node}{connector}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <span style={{ fontSize: 'var(--fs-micro)', letterSpacing: 'var(--ls-eyebrow)', textTransform: 'uppercase',
          color: linked ? 'var(--accent-bright)' : 'var(--text-tertiary)', fontWeight: 'var(--fw-semibold)' }}>
          Paso {String(index).padStart(2, '0')}
        </span>
        <h4 style={{ fontSize: 'var(--fs-h4)', fontWeight: 'var(--fw-semibold)' }}>{title}</h4>
        {description && <p style={{ fontSize: 'var(--fs-small)', color: 'var(--text-secondary)', lineHeight: 'var(--lh-snug)' }}>{description}</p>}
      </div>
    </div>
  );
}
