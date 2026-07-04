const vars = {
  default: { background: 'rgba(242,242,242,.04)', color: 'var(--text-secondary)', border: '1px solid var(--border-hairline)' },
  accent: { background: 'var(--ox-teal-08)', color: 'var(--accent-bright)', border: '1px solid var(--border-accent)' },
  solid: { background: 'var(--surface-card)', color: 'var(--text-primary)', border: '1px solid var(--border-hairline-strong)' },
};

export default function Tag({ children, variant = 'default', style, ...rest }) {
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 6, padding: '5px 12px',
      borderRadius: 'var(--radius-pill)', fontFamily: 'var(--font-sans)', fontSize: 'var(--fs-caption)',
      fontWeight: 'var(--fw-medium)', letterSpacing: 'var(--ls-tag)', lineHeight: 1, whiteSpace: 'nowrap',
      ...(vars[variant] || vars.default), ...style,
    }} {...rest}>{children}</span>
  );
}
