const sizes = {
  sm: { padding: '0 16px', height: 38, fontSize: 'var(--fs-caption)' },
  md: { padding: '0 24px', height: 48, fontSize: 'var(--fs-small)' },
  lg: { padding: '0 32px', height: 56, fontSize: 'var(--fs-body)' },
};
const variants = {
  primary: { background: 'var(--accent)', color: '#04141B', borderColor: 'transparent', boxShadow: 'var(--glow-rest)', hbg: 'var(--accent-bright)', hsh: 'var(--glow-strong)' },
  secondary: { background: 'var(--surface-card)', color: 'var(--text-primary)', borderColor: 'var(--border-hairline-strong)', boxShadow: 'none', hbg: 'var(--surface-card-hover)', hbd: 'var(--border-accent)', hsh: 'var(--glow-rest)' },
  ghost: { background: 'transparent', color: 'var(--text-primary)', borderColor: 'var(--border-hairline)', boxShadow: 'none', hbd: 'var(--border-accent)', hcl: 'var(--accent-bright)' },
};

export default function Button({ children, variant = 'primary', size = 'md', href, iconRight, iconLeft, disabled = false, type = 'button', style, ...rest }) {
  const s = sizes[size] || sizes.md;
  const v = variants[variant] || variants.primary;
  const base = {
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 10,
    height: s.height, padding: s.padding, borderRadius: 'var(--radius-pill)',
    fontFamily: 'var(--font-sans)', fontWeight: 'var(--fw-semibold)', fontSize: s.fontSize,
    letterSpacing: '0.01em', lineHeight: 1, cursor: disabled ? 'not-allowed' : 'pointer',
    border: '1px solid transparent', userSelect: 'none', whiteSpace: 'nowrap',
    opacity: disabled ? 0.45 : 1, WebkitTapHighlightColor: 'transparent',
    transition: 'box-shadow var(--dur-glow) var(--ease-out), background var(--dur) var(--ease-out), border-color var(--dur) var(--ease-out), transform var(--dur-fast) var(--ease-out), color var(--dur) var(--ease-out)',
  };
  const onEnter = (e) => { if (disabled) return; const el = e.currentTarget;
    el.style.transform = 'translateY(-1px)';
    if (v.hbg) el.style.background = v.hbg;
    if (v.hsh) el.style.boxShadow = v.hsh;
    if (v.hbd) el.style.borderColor = v.hbd;
    if (v.hcl) el.style.color = v.hcl; };
  const onLeave = (e) => { const el = e.currentTarget;
    el.style.transform = 'translateY(0)'; el.style.background = v.background;
    el.style.boxShadow = v.boxShadow || 'none'; el.style.borderColor = v.borderColor;
    el.style.color = v.color; };
  const onDown = (e) => { if (!disabled) e.currentTarget.style.transform = 'translateY(0) scale(0.98)'; };
  const onUp = (e) => { if (!disabled) e.currentTarget.style.transform = 'translateY(-1px)'; };
  const El = href && !disabled ? 'a' : 'button';
  const elProps = El === 'a' ? { href } : { type, disabled };
  return (
    <El {...elProps} onMouseEnter={onEnter} onMouseLeave={onLeave} onMouseDown={onDown} onMouseUp={onUp}
      style={{ ...base, ...v, ...style }} {...rest}>
      {iconLeft}{children}{iconRight}
    </El>
  );
}
